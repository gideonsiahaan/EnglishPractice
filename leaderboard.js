(function () {
  window.EP = window.EP || {};

  const LOCAL_LB_KEY = "ep_leaderboard_v2";
  const LEGACY_LB_KEY = "galactic_players";

  function getDbBaseUrl() {
    const raw = (window.EP_CONFIG && window.EP_CONFIG.firebaseDatabaseUrl) || "";
    return raw.trim().replace(/\/+$/, "");
  }

  function isCloudEnabled() {
    return Boolean(getDbBaseUrl());
  }

  function toPlayerKey(name) {
    return (
      String(name || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9_-]/g, "_")
        .slice(0, 32) || "player"
    );
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLocalEntries() {
    let entries = [];
    try {
      const saved = localStorage.getItem(LOCAL_LB_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) entries = parsed;
      } else {
        const legacy = localStorage.getItem(LEGACY_LB_KEY);
        if (legacy) {
          const parsedLegacy = JSON.parse(legacy);
          if (Array.isArray(parsedLegacy)) {
            entries = parsedLegacy.map((p) => ({
              name: String(p.name || "Player").trim(),
              xp: Number(p.xp) || 0,
              tier: window.EP.getTierForXp(Number(p.xp) || 0).name,
              completedCount: 0,
              completedLevels: [],
              accuracy: 0,
              updatedAt: Date.now()
            }));
            localStorage.setItem(LOCAL_LB_KEY, JSON.stringify(entries));
          }
        }
      }
    } catch (e) {
      entries = [];
    }
    return entries;
  }

  function saveLocalEntries(entries) {
    try {
      localStorage.setItem(LOCAL_LB_KEY, JSON.stringify(entries));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function sortEntries(entries) {
    return [...entries].sort((a, b) => {
      if ((b.xp || 0) !== (a.xp || 0)) return (b.xp || 0) - (a.xp || 0);
      if ((b.completedCount || 0) !== (a.completedCount || 0)) {
        return (b.completedCount || 0) - (a.completedCount || 0);
      }
      return (b.accuracy || 0) - (a.accuracy || 0);
    });
  }

  function upsertLocalEntry(record) {
    const entries = getLocalEntries();
    const targetName = record.name.toLowerCase();
    const existingIndex = entries.findIndex(
      (p) => String(p.name || "").toLowerCase() === targetName
    );

    if (existingIndex >= 0) {
      const existing = entries[existingIndex];
      const mergedXp = Math.max(Number(existing.xp) || 0, Number(record.xp) || 0);
      const mergedLevels = Array.from(
        new Set([...(existing.completedLevels || []), ...(record.completedLevels || [])])
      );
      entries[existingIndex] = {
        ...existing,
        ...record,
        xp: mergedXp,
        tier: window.EP.getTierForXp(mergedXp).name,
        completedLevels: mergedLevels,
        completedCount: mergedLevels.length
      };
    } else {
      entries.push(record);
    }

    saveLocalEntries(entries);
    return entries;
  }

  async function fetchWithTimeout(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      return response;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchPlayerCloudProfile(username) {
    if (!isCloudEnabled() || !username) return null;
    const key = toPlayerKey(username);
    const url = `${getDbBaseUrl()}/leaderboard/${encodeURIComponent(key)}.json`;
    try {
      const res = await fetchWithTimeout(url, { method: "GET" }, 5000);
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || typeof data !== "object" || !data.name) return null;
      return data;
    } catch (e) {
      return null;
    }
  }

  async function syncPlayerScore(playerState) {
    if (!playerState || !playerState.name) {
      return { synced: false, mode: isCloudEnabled() ? "global" : "local" };
    }

    const completedLevels = Array.isArray(playerState.completedLevels)
      ? playerState.completedLevels
      : [];
    const accuracy =
      playerState.totalQuestionsAnswered > 0
        ? Math.round(
            (playerState.totalQuestionsCorrect / playerState.totalQuestionsAnswered) * 100
          )
        : 0;

    const record = {
      name: String(playerState.name).trim(),
      xp: Number(playerState.xp) || 0,
      tier: window.EP.getTierForXp(Number(playerState.xp) || 0).name,
      completedCount: completedLevels.length,
      completedLevels: completedLevels,
      accuracy: accuracy,
      totalQuizzesPlayed: Number(playerState.totalQuizzesPlayed) || 0,
      totalQuizzesWon: Number(playerState.totalQuizzesWon) || 0,
      totalQuestionsAnswered: Number(playerState.totalQuestionsAnswered) || 0,
      totalQuestionsCorrect: Number(playerState.totalQuestionsCorrect) || 0,
      updatedAt: Date.now()
    };

    upsertLocalEntry(record);

    if (!isCloudEnabled()) {
      return { synced: true, mode: "local" };
    }

    const key = toPlayerKey(record.name);
    const url = `${getDbBaseUrl()}/leaderboard/${encodeURIComponent(key)}.json`;

    try {
      const existing = await fetchPlayerCloudProfile(record.name);
      if (existing) {
        record.xp = Math.max(Number(existing.xp) || 0, record.xp);
        record.tier = window.EP.getTierForXp(record.xp).name;
        const mergedLevels = Array.from(
          new Set([...(existing.completedLevels || []), ...record.completedLevels])
        );
        record.completedLevels = mergedLevels;
        record.completedCount = mergedLevels.length;
      }

      const res = await fetchWithTimeout(
        url,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        },
        6000
      );

      return { synced: res.ok, mode: res.ok ? "global" : "local" };
    } catch (e) {
      return { synced: false, mode: "local" };
    }
  }

  async function fetchLeaderboard() {
    if (!isCloudEnabled()) {
      return {
        entries: sortEntries(getLocalEntries()),
        mode: "local",
        offlineError: false
      };
    }

    const url = `${getDbBaseUrl()}/leaderboard.json`;
    try {
      const res = await fetchWithTimeout(url, { method: "GET" }, 6000);
      if (!res.ok) throw new Error("Failed to fetch global leaderboard");
      const data = await res.json();
      const entries = [];

      if (data && typeof data === "object") {
        Object.keys(data).forEach((k) => {
          const item = data[k];
          if (item && typeof item === "object" && item.name && typeof item.xp === "number") {
            entries.push({
              name: String(item.name).trim(),
              xp: Number(item.xp) || 0,
              tier: item.tier || window.EP.getTierForXp(item.xp).name,
              completedCount: Number(item.completedCount) || 0,
              completedLevels: Array.isArray(item.completedLevels) ? item.completedLevels : [],
              accuracy: Number(item.accuracy) || 0,
              updatedAt: Number(item.updatedAt) || 0
            });
          }
        });
      }

      const sorted = sortEntries(entries);
      saveLocalEntries(sorted);
      return { entries: sorted, mode: "global", offlineError: false };
    } catch (e) {
      return {
        entries: sortEntries(getLocalEntries()),
        mode: "local",
        offlineError: true
      };
    }
  }

  async function fetchCloudAccountByUsername(username) {
    if (!isCloudEnabled() || !username) return null;
    const key = toPlayerKey(username);
    const url = `${getDbBaseUrl()}/accounts/${encodeURIComponent(key)}.json`;
    try {
      const res = await fetchWithTimeout(url, { method: "GET" }, 5000);
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || typeof data !== "object" || !data.username) return null;
      return data;
    } catch (e) {
      return null;
    }
  }

  async function saveCloudAccount(account) {
    if (!isCloudEnabled() || !account || !account.username) return false;
    const key = toPlayerKey(account.username);
    const url = `${getDbBaseUrl()}/accounts/${encodeURIComponent(key)}.json`;
    try {
      const res = await fetchWithTimeout(
        url,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(account)
        },
        6000
      );
      return res.ok;
    } catch (e) {
      return false;
    }
  }

  async function deletePlayerData(username) {
    if (!username) return;
    const targetName = String(username).toLowerCase().trim();
    const entries = getLocalEntries().filter(
      (p) => String(p.name || "").toLowerCase().trim() !== targetName
    );
    saveLocalEntries(entries);

    if (!isCloudEnabled()) return;
    const key = toPlayerKey(username);
    try {
      await Promise.all([
        fetchWithTimeout(`${getDbBaseUrl()}/leaderboard/${encodeURIComponent(key)}.json`, { method: "DELETE" }, 5000),
        fetchWithTimeout(`${getDbBaseUrl()}/accounts/${encodeURIComponent(key)}.json`, { method: "DELETE" }, 5000)
      ]);
    } catch (e) {
      // Ignore network errors on delete
    }
  }

  window.EP.Leaderboard = {
    isCloudEnabled: isCloudEnabled,
    escapeHtml: escapeHtml,
    fetchPlayerCloudProfile: fetchPlayerCloudProfile,
    syncPlayerScore: syncPlayerScore,
    fetchLeaderboard: fetchLeaderboard,
    fetchCloudAccountByUsername: fetchCloudAccountByUsername,
    saveCloudAccount: saveCloudAccount,
    deletePlayerData: deletePlayerData
  };
})();
