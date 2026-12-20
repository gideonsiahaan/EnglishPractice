(function () {
  const ACCOUNTS_KEY = "ep_accounts_v2";
  const SESSION_KEY = "ep_session_v1";
  const LANG_KEY = "ep_lang";

  let currentLang = localStorage.getItem(LANG_KEY) === "id" ? "id" : "en";
  let playerState = createEmptyPlayerState("");
  let currentQuiz = createEmptyQuizState();

  const I18N = {
    en: {
      authSub: "Practice English every day",
      logIn: "Log In",
      signUp: "Sign Up",
      username: "Username",
      password: "Password",
      enterUsername: "Enter your username",
      enterPassword: "Enter your password",
      chooseUsername: "3–20 characters",
      minPassword: "At least 6 characters",
      show: "Show",
      hide: "Hide",
      newHere: "New here?",
      createAccount: "Create an account",
      haveAccount: "Already have an account?",
      errUsername: "Username must be 3–20 characters (letters, numbers, spaces, _ or .).",
      errPassword: "Password must be at least 6 characters.",
      errTaken: "This username is already taken.",
      errMissing: "Please enter your username and password.",
      errInvalid: "Invalid username or password.",
      navLearn: "Learn",
      navLeaderboard: "Leaderboard",
      navProfile: "Profile",
      logOut: "Log Out",
      logoutConfirm: "Are you sure you want to log out?",
      deleteAccount: "Delete Account",
      deleteAccountConfirm: "Permanently delete your account, progress, and leaderboard rank? This cannot be undone.",
      cancel: "Cancel",
      learnWelcome: "Welcome back, {name}!",
      learnSub: "Complete each level with at least 80% accuracy to unlock the next one.",
      totalXp: "Total XP",
      accuracy: "Accuracy",
      levelsCleared: "Levels Cleared",
      ready: "Ready",
      completed: "✓ Completed",
      inProgress: "In Progress ({n}/15)",
      locked: "Locked",
      start: "Start",
      resume: "Resume",
      practice: "Practice",
      questionsCount: "15 Questions",
      questionProgress: "Question {i} of {n}",
      typeMcq: "Multiple Choice",
      typeDialogue: "Dialogue",
      typeBlank: "Fill in the Blank",
      typeMatch: "Word Matching",
      typeOrder: "Sentence Order",
      hintBtn: "Hint",
      checkAnswer: "Check Answer",
      continueBtn: "Continue",
      finishBtn: "Finish",
      correctTitle: "Correct!",
      wrongTitle: "Not quite",
      blankPlaceholder: "Type your answer...",
      outOfHearts: "Out of Hearts",
      outOfHeartsDesc: "You ran out of hearts for this attempt. Try again or return to the learning path.",
      tryAgain: "Try Again",
      backToLearn: "Back to Learn",
      perfectScore: "Perfect Score!",
      levelComplete: "Level Complete!",
      keepPracticing: "Keep Practicing",
      passedDesc: "You passed {name} with {score}% accuracy.",
      failedDesc: "You need at least {min}% accuracy to pass {name}.",
      xpEarned: "⚡ +{xp} XP Earned!",
      xpEarnedBonus: "⚡ +{xp} XP Earned (includes +15 Perfect Bonus!)",
      time: "Time",
      correctLbl: "Correct",
      wrongLbl: "Wrong",
      practiceAgain: "Practice Again",
      viewLeaderboard: "View Leaderboard",
      lbSub: "Compete with other learners and climb the rank tiers.",
      refresh: "Refresh",
      loadingRankings: "Loading rankings...",
      emptyLb: "No learners on the leaderboard yet. Complete a level to claim #1!",
      levelsClearedRow: "{n}/5 levels cleared",
      youTag: " (You)",
      profileSub: "Your learning progress and tier standing.",
      xpToNext: "{n} XP to {tier}",
      maxTier: "Max Tier Reached",
      questionAccuracy: "Question Accuracy",
      passRate: "Pass Rate",
      tierSuffix: "Tier",
      descBeginner: "Greetings, Grammar Basics & Fundamental IT",
      descIntermediate: "Tenses, Passive Voice, Conditionals & Logic",
      descAdvanced: "Formal Structure, Inversions & Career English",
      descExpert: "Complex Syntax, Subjunctives & Advanced Conditionals",
      descMaster: "TOEFL/IELTS Standard & Senior IT Vocabulary"
    },
    id: {
      authSub: "Latihan Bahasa Inggris setiap hari",
      logIn: "Masuk",
      signUp: "Daftar",
      username: "Username",
      password: "Kata Sandi",
      enterUsername: "Masukkan username kamu",
      enterPassword: "Masukkan kata sandi",
      chooseUsername: "3–20 karakter",
      minPassword: "Minimal 6 karakter",
      show: "Lihat",
      hide: "Tutup",
      newHere: "Belum punya akun?",
      createAccount: "Daftar sekarang",
      haveAccount: "Sudah punya akun?",
      errUsername: "Username harus 3–20 karakter (huruf, angka, spasi, _ atau .).",
      errPassword: "Kata sandi minimal 6 karakter.",
      errTaken: "Username ini sudah dipakai.",
      errMissing: "Masukkan username dan kata sandi terlebih dahulu.",
      errInvalid: "Username atau kata sandi salah.",
      navLearn: "Belajar",
      navLeaderboard: "Peringkat",
      navProfile: "Profil",
      logOut: "Keluar",
      logoutConfirm: "Yakin ingin keluar dari akun?",
      deleteAccount: "Hapus Akun",
      deleteAccountConfirm: "Hapus permanen akun, progres, dan peringkat kamu? Tindakan ini tidak bisa dibatalkan.",
      cancel: "Batal",
      learnWelcome: "Selamat datang, {name}!",
      learnSub: "Selesaikan setiap level dengan akurasi minimal 80% untuk membuka level berikutnya.",
      totalXp: "Total XP",
      accuracy: "Akurasi",
      levelsCleared: "Level Selesai",
      ready: "Siap",
      completed: "✓ Selesai",
      inProgress: "Berjalan ({n}/15)",
      locked: "Terkunci",
      start: "Mulai",
      resume: "Lanjut",
      practice: "Latihan",
      questionsCount: "15 Soal",
      questionProgress: "Soal {i} dari {n}",
      typeMcq: "Pilihan Ganda",
      typeDialogue: "Dialog",
      typeBlank: "Isian Singkat",
      typeMatch: "Cocokkan Kata",
      typeOrder: "Susun Kalimat",
      hintBtn: "Petunjuk",
      checkAnswer: "Cek Jawaban",
      continueBtn: "Lanjut",
      finishBtn: "Selesai",
      correctTitle: "Benar!",
      wrongTitle: "Kurang tepat",
      blankPlaceholder: "Ketik jawabanmu...",
      outOfHearts: "Nyawa Habis",
      outOfHeartsDesc: "Nyawamu habis untuk percobaan ini. Coba lagi atau kembali ke daftar level.",
      tryAgain: "Coba Lagi",
      backToLearn: "Kembali Belajar",
      perfectScore: "Nilai Sempurna!",
      levelComplete: "Level Selesai!",
      keepPracticing: "Terus Berlatih",
      passedDesc: "Kamu lulus {name} dengan akurasi {score}%.",
      failedDesc: "Kamu butuh minimal {min}% akurasi untuk lulus {name}.",
      xpEarned: "⚡ +{xp} XP Didapat!",
      xpEarnedBonus: "⚡ +{xp} XP Didapat (termasuk +15 Bonus Sempurna!)",
      time: "Waktu",
      correctLbl: "Benar",
      wrongLbl: "Salah",
      practiceAgain: "Latihan Lagi",
      viewLeaderboard: "Lihat Peringkat",
      lbSub: "Bersaing dengan pelajar lain dan naikkan tier kamu.",
      refresh: "Muat Ulang",
      loadingRankings: "Memuat peringkat...",
      emptyLb: "Belum ada pemain di peringkat. Selesaikan 1 level untuk jadi #1!",
      levelsClearedRow: "{n}/5 level selesai",
      youTag: " (Kamu)",
      profileSub: "Progres belajar dan peringkat tier kamu.",
      xpToNext: "{n} XP lagi ke {tier}",
      maxTier: "Tier Tertinggi",
      questionAccuracy: "Akurasi Soal",
      passRate: "Tingkat Lulus",
      tierSuffix: "Tier",
      descBeginner: "Sapaan, Grammar Dasar & Istilah IT",
      descIntermediate: "Tenses, Kalimat Pasif, Pengandaian & Logika",
      descAdvanced: "Struktur Formal, Inversi & Bahasa Inggris Karier",
      descExpert: "Sintaks Kompleks, Subjunctive & Conditional Lanjutan",
      descMaster: "Standar TOEFL/IELTS & Kosakata IT Lanjutan"
    }
  };

  function t(key, vars) {
    const dict = I18N[currentLang] || I18N.en;
    let text = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return text;
  }

  function setLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (e) {
      // Ignore storage errors
    }

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.innerText = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    const blankInput = document.getElementById("text-answer-input");
    if (blankInput) blankInput.setAttribute("placeholder", t("blankPlaceholder"));

    const hintBtn = document.getElementById("hint-btn");
    if (hintBtn) {
      hintBtn.innerHTML = `💡 ${t("hintBtn")} (<span id="hint-count">${currentQuiz.hintsLeft}</span>)`;
    }

    if (playerState.name) {
      applyProfileData();
      renderLearningPath();
      if (document.body.classList.contains("in-quiz") && currentQuiz.questions.length > 0) {
        showQuestion();
      }
      const lbPage = document.getElementById("page-leaderboard");
      if (lbPage && lbPage.style.display !== "none") {
        loadAndRenderLeaderboard();
      }
    }
  }

  function createEmptyPlayerState(name) {
    return {
      name: name || "",
      xp: 0,
      completedLevels: [],
      totalQuizzesPlayed: 0,
      totalQuizzesWon: 0,
      totalQuestionsAnswered: 0,
      totalQuestionsCorrect: 0,
      resumeProgress: {},
      savedAnswers: {},
      savedQuestions: {},
      savedQuizMeta: {}
    };
  }

  function createEmptyQuizState() {
    return {
      level: "",
      questions: [],
      currentIndex: 0,
      correct: 0,
      wrong: 0,
      lives: 5,
      hintsLeft: 2,
      timerInterval: null,
      secondsElapsed: 0,
      selectedMatchLeft: null,
      matchesMade: {},
      userAnswers: []
    };
  }

  function getUserStorageKey(username) {
    return "ep_user_" + String(username || "").toLowerCase().trim();
  }

  function loadGame(username) {
    const key = getUserStorageKey(username);
    const legacyKey = "eq_user_" + String(username || "").toLowerCase().trim();
    const saved = localStorage.getItem(key) || localStorage.getItem(legacyKey);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        playerState = { ...createEmptyPlayerState(username), ...parsed };
        playerState.name = username;
        if (!Array.isArray(playerState.completedLevels)) playerState.completedLevels = [];
        if (!playerState.resumeProgress) playerState.resumeProgress = {};
        if (!playerState.savedAnswers) playerState.savedAnswers = {};
        if (!playerState.savedQuestions) playerState.savedQuestions = {};
        if (!playerState.savedQuizMeta) playerState.savedQuizMeta = {};
      } catch (e) {
        playerState = createEmptyPlayerState(username);
      }
    } else {
      playerState = createEmptyPlayerState(username);
    }
  }

  function saveGame() {
    if (!playerState.name) return;
    const key = getUserStorageKey(playerState.name);
    try {
      localStorage.setItem(key, JSON.stringify(playerState));
      localStorage.setItem(SESSION_KEY, JSON.stringify({ username: playerState.name }));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  /* ================= AUTH HELPERS (SHA-256 + LOCAL/CLOUD) ================= */
  function sha256(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  function getLocalAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalAccount(account) {
    const accounts = getLocalAccounts();
    const idx = accounts.findIndex(
      (a) => a.username.toLowerCase() === account.username.toLowerCase()
    );
    if (idx >= 0) accounts[idx] = account;
    else accounts.push(account);
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {
      // Ignore quota errors
    }
  }

  function showAuthError(msg) {
    const el = document.getElementById("auth-error");
    if (!msg) {
      el.classList.remove("show");
      el.innerText = "";
    } else {
      el.innerText = msg;
      el.classList.add("show");
    }
  }

  function resetAuthForms() {
    const loginForm = document.getElementById("form-login");
    const signupForm = document.getElementById("form-signup");
    if (loginForm) loginForm.reset();
    if (signupForm) signupForm.reset();

    ["login-username", "login-password", "signup-username", "signup-password"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });

    ["login-password", "signup-password"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.type = "password";
    });

    document.querySelectorAll(".toggle-pw-btn").forEach((btn) => {
      btn.innerText = t("show");
    });

    showAuthError("");
  }

  function deleteLocalAccount(username) {
    const target = String(username || "").toLowerCase().trim();
    const accounts = getLocalAccounts().filter(
      (a) => String(a.username || "").toLowerCase().trim() !== target
    );
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function switchAuthTab(mode) {
    resetAuthForms();
    const isLogin = mode === "login";
    document.getElementById("tab-login").classList.toggle("active", isLogin);
    document.getElementById("tab-signup").classList.toggle("active", !isLogin);
    document.getElementById("form-login").style.display = isLogin ? "block" : "none";
    document.getElementById("form-signup").style.display = isLogin ? "none" : "block";
  }

  /* ================= MODAL HELPER ================= */
  function showModal(title, desc, buttons) {
    const modal = document.getElementById("app-modal");
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-desc").innerText = desc;
    const actionsEl = document.getElementById("modal-actions");
    actionsEl.innerHTML = "";

    buttons.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = b.className || "btn btn-secondary btn-full";
      btn.innerText = b.label;
      btn.onclick = () => {
        closeModal();
        if (b.onClick) b.onClick();
      };
      actionsEl.appendChild(btn);
    });

    modal.classList.add("open");
  }

  function closeModal() {
    document.getElementById("app-modal").classList.remove("open");
  }

  /* ================= AUTH ================= */
  async function enterSession(username) {
    loadGame(username);
    saveGame();
    showMainLayout();

    const cloudProfile = await window.EP.Leaderboard.fetchPlayerCloudProfile(username);
    if (cloudProfile) {
      let changed = false;
      if ((cloudProfile.xp || 0) > (playerState.xp || 0)) {
        playerState.xp = cloudProfile.xp;
        changed = true;
      }
      if (Array.isArray(cloudProfile.completedLevels)) {
        const merged = Array.from(
          new Set([...playerState.completedLevels, ...cloudProfile.completedLevels])
        );
        if (merged.length !== playerState.completedLevels.length) {
          playerState.completedLevels = merged;
          changed = true;
        }
      }
      if (changed) {
        saveGame();
        applyProfileData();
        renderLearningPath();
      }
    }

    window.EP.Leaderboard.syncPlayerScore(playerState);
  }

  async function handleSignUp(e) {
    e.preventDefault();
    showAuthError("");

    const username = document.getElementById("signup-username").value.trim();
    const password = document.getElementById("signup-password").value;

    if (!/^[a-zA-Z0-9_.\s]{3,20}$/.test(username)) {
      showAuthError(t("errUsername"));
      return;
    }
    if (password.length < 6) {
      showAuthError(t("errPassword"));
      return;
    }

    const localAccounts = getLocalAccounts();
    if (localAccounts.some((a) => a.username.toLowerCase() === username.toLowerCase())) {
      showAuthError(t("errTaken"));
      return;
    }

    if (window.EP.Leaderboard.isCloudEnabled()) {
      const existingCloud = await window.EP.Leaderboard.fetchCloudAccountByUsername(username);
      if (existingCloud) {
        showAuthError(t("errTaken"));
        return;
      }
    }

    const newAccount = {
      username: username,
      passwordHash: sha256(password),
      createdAt: Date.now()
    };

    saveLocalAccount(newAccount);
    await window.EP.Leaderboard.saveCloudAccount(newAccount);
    resetAuthForms();
    await enterSession(newAccount.username);
  }

  async function handleLogin(e) {
    e.preventDefault();
    showAuthError("");

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    if (!username || !password) {
      showAuthError(t("errMissing"));
      return;
    }

    const localAccounts = getLocalAccounts();
    let account = localAccounts.find(
      (a) => a.username.toLowerCase() === username.toLowerCase()
    );

    if (!account && window.EP.Leaderboard.isCloudEnabled()) {
      account = await window.EP.Leaderboard.fetchCloudAccountByUsername(username);
      if (account) saveLocalAccount(account);
    }

    if (!account || account.passwordHash !== sha256(password)) {
      showAuthError(t("errInvalid"));
      return;
    }

    resetAuthForms();
    await enterSession(account.username);
  }

  function requestLogout() {
    showModal(t("logOut"), t("logoutConfirm"), [
      {
        label: t("logOut"),
        className: "btn btn-danger btn-full",
        onClick: () => {
          clearInterval(currentQuiz.timerInterval);
          localStorage.removeItem(SESSION_KEY);
          playerState = createEmptyPlayerState("");
          document.body.classList.remove("in-quiz");
          resetAuthForms();
          document.getElementById("screen-main").classList.remove("active");
          document.getElementById("screen-login").style.display = "flex";
          switchAuthTab("login");
        }
      },
      { label: t("cancel"), className: "btn btn-secondary btn-full" }
    ]);
  }

  function requestDeleteAccount() {
    const username = playerState.name;
    if (!username) return;
    showModal(t("deleteAccount"), t("deleteAccountConfirm"), [
      {
        label: t("deleteAccount"),
        className: "btn btn-danger btn-full",
        onClick: async () => {
          clearInterval(currentQuiz.timerInterval);
          deleteLocalAccount(username);
          localStorage.removeItem(getUserStorageKey(username));
          localStorage.removeItem("eq_user_" + username.toLowerCase().trim());
          localStorage.removeItem(SESSION_KEY);
          await window.EP.Leaderboard.deletePlayerData(username);
          playerState = createEmptyPlayerState("");
          document.body.classList.remove("in-quiz");
          resetAuthForms();
          document.getElementById("screen-main").classList.remove("active");
          document.getElementById("screen-login").style.display = "flex";
          switchAuthTab("login");
        }
      },
      { label: t("cancel"), className: "btn btn-secondary btn-full" }
    ]);
  }

  /* ================= PROFILE & NAVIGATION ================= */
  function applyProfileData() {
    const name = playerState.name || "Player";
    const initial = name.charAt(0).toUpperCase();
    const xp = Number(playerState.xp) || 0;
    const tierInfo = window.EP.getNextTierInfo(xp);
    const tier = tierInfo.current;

    const winRate =
      playerState.totalQuizzesPlayed > 0
        ? Math.round((playerState.totalQuizzesWon / playerState.totalQuizzesPlayed) * 100)
        : 0;
    const accuracy =
      playerState.totalQuestionsAnswered > 0
        ? Math.round((playerState.totalQuestionsCorrect / playerState.totalQuestionsAnswered) * 100)
        : 0;

    // Sidebar
    document.getElementById("u-avatar").innerText = initial;
    document.getElementById("u-name").innerText = name;
    document.getElementById("u-tier").innerText = `${tier.badgeIcon} ${tier.name} ${t("tierSuffix")}`;
    document.getElementById("u-xp-bar").style.width = `${tierInfo.progress}%`;
    document.getElementById("u-total-xp").innerText = `${xp} XP`;

    // Mobile Topbar
    document.getElementById("m-tier-pill").innerText = `${tier.badgeIcon} ${tier.name}`;
    document.getElementById("m-xp-pill").innerText = `⚡ ${xp} XP`;

    // Learn Page Quick Stats
    document.getElementById("learn-welcome").innerText = t("learnWelcome", { name: name });
    document.getElementById("stat-xp").innerText = xp;
    document.getElementById("stat-accuracy").innerText = `${accuracy}%`;
    document.getElementById("stat-cleared").innerText = `${playerState.completedLevels.length} / 5`;

    // Profile Page
    document.getElementById("p-avatar").innerText = initial;
    document.getElementById("p-name").innerText = name;
    document.getElementById("p-tier").innerText = `${tier.badgeIcon} ${tier.name} ${t("tierSuffix")}`;
    document.getElementById("p-tier-current").innerText = tier.name;
    document.getElementById("p-tier-next").innerText = tierInfo.next
      ? t("xpToNext", { n: tierInfo.xpNeeded, tier: tierInfo.next.name })
      : t("maxTier");
    document.getElementById("p-xp-bar").style.width = `${tierInfo.progress}%`;
    document.getElementById("p-stat-xp").innerText = xp;
    document.getElementById("p-stat-accuracy").innerText = `${accuracy}%`;
    document.getElementById("p-stat-winrate").innerText = `${winRate}%`;
    document.getElementById("p-stat-cleared").innerText = `${playerState.completedLevels.length} / 5`;
  }

  function showMainLayout() {
    document.getElementById("screen-login").style.display = "none";
    document.getElementById("screen-main").classList.add("active");
    applyProfileData();
    renderLearningPath();
    switchTab("learn");
  }

  function switchTab(tabId) {
    if (tabId !== "quiz" && currentQuiz.timerInterval) {
      clearInterval(currentQuiz.timerInterval);
      currentQuiz.timerInterval = null;
    }

    document.body.classList.toggle("in-quiz", tabId === "quiz");

    document.querySelectorAll(".tab-page").forEach((p) => {
      p.style.display = "none";
    });
    document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((el) => {
      el.classList.remove("active");
    });

    const pageEl = document.getElementById("page-" + tabId);
    if (pageEl) pageEl.style.display = "block";

    const desktopNav = document.getElementById("nav-" + tabId);
    const mobileNav = document.getElementById("m-nav-" + tabId);
    if (desktopNav) desktopNav.classList.add("active");
    if (mobileNav) mobileNav.classList.add("active");

    if (tabId === "learn") {
      applyProfileData();
      renderLearningPath();
    } else if (tabId === "leaderboard") {
      loadAndRenderLeaderboard();
    } else if (tabId === "profile") {
      applyProfileData();
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ================= LEARNING PATH ================= */
  function renderLearningPath() {
    const container = document.getElementById("learning-path");
    container.innerHTML = "";
    const keys = Object.keys(window.EP.levelsData);

    keys.forEach((key, idx) => {
      const lvl = window.EP.levelsData[key];
      const isCleared = playerState.completedLevels.includes(key);
      const isLocked = idx > 0 && !playerState.completedLevels.includes(keys[idx - 1]);
      const hasResume =
        !isLocked &&
        playerState.resumeProgress &&
        playerState.resumeProgress[key] !== undefined &&
        playerState.savedAnswers &&
        Array.isArray(playerState.savedAnswers[key]) &&
        playerState.savedAnswers[key].filter(Boolean).length > 0;

      const card = document.createElement("div");
      card.className = `unit-card ${isLocked ? "unit-locked" : ""}`;
      card.style.borderLeft = `6px solid ${isLocked ? "var(--border)" : lvl.accentColor}`;

      let badgeHtml = `<span class="unit-badge badge-active">${t("ready")}</span>`;
      let btnLabel = t("start");
      let btnClass = "btn btn-primary";

      if (isLocked) {
        badgeHtml = `<span class="unit-badge badge-locked">🔒 ${t("locked")}</span>`;
        btnLabel = t("locked");
        btnClass = "btn btn-secondary";
      } else if (hasResume) {
        const answeredCount = playerState.savedAnswers[key].filter(Boolean).length;
        badgeHtml = `<span class="unit-badge badge-resume">${t("inProgress", { n: answeredCount })}</span>`;
        btnLabel = t("resume");
        btnClass = "btn btn-primary";
      } else if (isCleared) {
        badgeHtml = `<span class="unit-badge badge-done">${t("completed")}</span>`;
        btnLabel = t("practice");
        btnClass = "btn btn-secondary";
      }

      const descKey = "desc" + key.charAt(0).toUpperCase() + key.slice(1);
      card.innerHTML = `
        <div class="unit-info">
          <div class="unit-badges">
            ${badgeHtml}
            <span class="unit-badge" style="background: var(--bg-elevated); color: var(--text-muted);">${t("questionsCount")} • +${isCleared ? lvl.replayXp : lvl.xp} XP</span>
          </div>
          <div class="unit-title">${lvl.name}</div>
          <div class="unit-desc">${t(descKey)}</div>
        </div>
        <div class="unit-action">
          <button class="${btnClass}" type="button" ${isLocked ? "disabled" : ""}>${btnLabel}</button>
        </div>
      `;

      if (!isLocked) {
        const actionBtn = card.querySelector(".unit-action button");
        actionBtn.onclick = () => startQuiz(key);
      }

      container.appendChild(card);
    });
  }

  /* ================= QUIZ ENGINE ================= */
  function startQuiz(levelKey) {
    clearInterval(currentQuiz.timerInterval);
    currentQuiz = createEmptyQuizState();
    currentQuiz.level = levelKey;

    const hasSaved =
      playerState.resumeProgress &&
      playerState.resumeProgress[levelKey] !== undefined &&
      playerState.savedQuestions &&
      Array.isArray(playerState.savedQuestions[levelKey]);

    if (hasSaved) {
      currentQuiz.currentIndex = playerState.resumeProgress[levelKey];
      currentQuiz.userAnswers = playerState.savedAnswers[levelKey] || [];
      currentQuiz.questions = playerState.savedQuestions[levelKey];
      const meta = (playerState.savedQuizMeta && playerState.savedQuizMeta[levelKey]) || {};
      currentQuiz.lives = typeof meta.lives === "number" && meta.lives > 0 ? meta.lives : 5;
      currentQuiz.hintsLeft = typeof meta.hintsLeft === "number" ? meta.hintsLeft : 2;
      currentQuiz.secondsElapsed = typeof meta.secondsElapsed === "number" ? meta.secondsElapsed : 0;

      currentQuiz.questions.forEach((_, idx) => {
        if (currentQuiz.userAnswers[idx]) {
          if (currentQuiz.userAnswers[idx].isCorrect) currentQuiz.correct++;
          else currentQuiz.wrong++;
        }
      });
    } else {
      currentQuiz.questions = JSON.parse(JSON.stringify(window.EP.questionsData[levelKey]));
      currentQuiz.questions.sort(() => Math.random() - 0.5);
    }

    document.getElementById("q-nav-drawer").classList.remove("open");
    switchTab("quiz");
    updateHeartsUI(false);
    renderTimer();
    startTimer();
    showQuestion();
  }

  function startTimer() {
    clearInterval(currentQuiz.timerInterval);
    currentQuiz.timerInterval = setInterval(() => {
      currentQuiz.secondsElapsed++;
      renderTimer();
    }, 1000);
  }

  function renderTimer() {
    const mins = Math.floor(currentQuiz.secondsElapsed / 60);
    const secs = currentQuiz.secondsElapsed % 60;
    document.getElementById("q-timer").innerText = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function saveQuizCheckpoint() {
    if (!playerState.resumeProgress) playerState.resumeProgress = {};
    if (!playerState.savedAnswers) playerState.savedAnswers = {};
    if (!playerState.savedQuestions) playerState.savedQuestions = {};
    if (!playerState.savedQuizMeta) playerState.savedQuizMeta = {};

    playerState.savedQuestions[currentQuiz.level] = currentQuiz.questions;
    playerState.resumeProgress[currentQuiz.level] = currentQuiz.currentIndex;
    playerState.savedAnswers[currentQuiz.level] = currentQuiz.userAnswers;
    playerState.savedQuizMeta[currentQuiz.level] = {
      lives: currentQuiz.lives,
      hintsLeft: currentQuiz.hintsLeft,
      secondsElapsed: currentQuiz.secondsElapsed
    };
    saveGame();
  }

  function clearQuizCheckpoint(levelKey) {
    if (playerState.resumeProgress) delete playerState.resumeProgress[levelKey];
    if (playerState.savedAnswers) delete playerState.savedAnswers[levelKey];
    if (playerState.savedQuestions) delete playerState.savedQuestions[levelKey];
    if (playerState.savedQuizMeta) delete playerState.savedQuizMeta[levelKey];
    saveGame();
  }

  function updateHeartsUI(animate) {
    const el = document.getElementById("quiz-hearts");
    el.innerText = `❤️ ${currentQuiz.lives}`;
    if (animate) {
      el.classList.remove("shake");
      void el.offsetWidth;
      el.classList.add("shake");
    }
  }

  function loseHeart() {
    currentQuiz.lives = Math.max(0, currentQuiz.lives - 1);
    updateHeartsUI(true);
    saveQuizCheckpoint();

    if (currentQuiz.lives <= 0) {
      clearInterval(currentQuiz.timerInterval);
      setTimeout(() => {
        showModal(
          t("outOfHearts"),
          t("outOfHeartsDesc"),
          [
            {
              label: t("tryAgain"),
              className: "btn btn-primary btn-full",
              onClick: () => retryQuiz()
            },
            {
              label: t("backToLearn"),
              className: "btn btn-secondary btn-full",
              onClick: () => {
                clearQuizCheckpoint(currentQuiz.level);
                switchTab("learn");
              }
            }
          ]
        );
      }, 450);
    }
  }

  function renderNavigatorGrid() {
    const grid = document.getElementById("quiz-navigator-grid");
    grid.innerHTML = "";

    currentQuiz.questions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-nav-btn";
      btn.innerText = idx + 1;

      if (idx === currentQuiz.currentIndex) {
        btn.classList.add("active");
      } else if (currentQuiz.userAnswers[idx]) {
        btn.classList.add(
          currentQuiz.userAnswers[idx].isCorrect ? "answered-correct" : "answered-wrong"
        );
      }

      btn.onclick = () => {
        currentQuiz.currentIndex = idx;
        saveQuizCheckpoint();
        showQuestion();
      };
      grid.appendChild(btn);
    });
  }

  function resetQuizFooter() {
    const footer = document.getElementById("quiz-footer");
    footer.className = "quiz-footer";
    document.getElementById("feedback-copy").style.display = "none";
    document.getElementById("check-btn").style.display = "none";
    document.getElementById("next-btn").style.display = "none";
  }

  function showQuestion() {
    resetQuizFooter();

    const hintBanner = document.getElementById("quiz-hint-banner");
    hintBanner.classList.remove("show");
    hintBanner.innerText = "";

    document.getElementById("hint-btn").disabled = currentQuiz.hintsLeft <= 0;
    document.getElementById("hint-count").innerText = currentQuiz.hintsLeft;

    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    const pastAnswer = currentQuiz.userAnswers[currentQuiz.currentIndex];

    const total = currentQuiz.questions.length;
    const answeredCount = currentQuiz.userAnswers.filter(Boolean).length;
    document.getElementById("q-progress-txt").innerText = t("questionProgress", {
      i: currentQuiz.currentIndex + 1,
      n: total
    });
    document.getElementById("q-progress-fill").style.width = `${Math.round(((currentQuiz.currentIndex + 1) / total) * 100)}%`;

    const allAnswered = answeredCount === total;
    document.getElementById("next-btn").innerText = allAnswered ? t("finishBtn") : t("continueBtn");

    const typeMap = {
      mcq: t("typeMcq"),
      dialogue: t("typeDialogue"),
      blank: t("typeBlank"),
      match: t("typeMatch"),
      order: t("typeOrder")
    };
    document.getElementById("q-type-label").innerText = typeMap[qData.type] || "Question";
    document.getElementById("q-text").innerText =
      qData.q || "Complete the conversation below:";

    const qOptionsBlock = document.getElementById("q-options-block");
    const qDialogue = document.getElementById("q-dialogue");
    const qMatchBlock = document.getElementById("q-matching-block");
    const qWriteBlock = document.getElementById("q-write-block");
    const textInput = document.getElementById("text-answer-input");
    const preview = document.getElementById("sentence-preview");
    const wordsBank = document.getElementById("sentence-words");
    const footer = document.getElementById("quiz-footer");
    const checkBtn = document.getElementById("check-btn");

    qOptionsBlock.innerHTML = "";
    qOptionsBlock.style.display = "none";
    qDialogue.innerHTML = "";
    qDialogue.classList.remove("show");
    qMatchBlock.style.display = "none";
    qWriteBlock.style.display = "none";
    textInput.style.display = "none";
    textInput.value = "";
    textInput.disabled = false;
    textInput.className = "blank-input";
    preview.style.display = "none";
    preview.innerHTML = "";
    wordsBank.style.display = "none";
    wordsBank.innerHTML = "";

    if (qData.type === "mcq") {
      qOptionsBlock.style.display = "grid";
      renderMcqOptions(qData, pastAnswer);
    } else if (qData.type === "dialogue") {
      qDialogue.classList.add("show");
      qDialogue.innerHTML = `
        <div class="chat-row left">
          <div class="chat-speaker">${window.EP.Leaderboard.escapeHtml(qData.speakerA)}</div>
          <div class="chat-bubble">"${window.EP.Leaderboard.escapeHtml(qData.lineA)}"</div>
        </div>
        <div class="chat-row right">
          <div class="chat-speaker">${window.EP.Leaderboard.escapeHtml(qData.speakerB)}</div>
          <div class="chat-bubble">"${window.EP.Leaderboard.escapeHtml(qData.lineB)}"</div>
        </div>
      `;
      qOptionsBlock.style.display = "grid";
      renderMcqOptions(qData, pastAnswer);
    } else if (qData.type === "blank") {
      qWriteBlock.style.display = "block";
      textInput.style.display = "block";
      if (pastAnswer) {
        textInput.value = pastAnswer.value || "";
        textInput.disabled = true;
        textInput.className = pastAnswer.isCorrect
          ? "blank-input correct-input"
          : "blank-input wrong-input";
      } else {
        footer.classList.add("show");
        checkBtn.style.display = "inline-flex";
        setTimeout(() => textInput.focus(), 60);
      }
    } else if (qData.type === "match") {
      qMatchBlock.style.display = "grid";
      currentQuiz.selectedMatchLeft = null;
      currentQuiz.matchesMade = {};
      setupMatchingGame(qData, pastAnswer);
    } else if (qData.type === "order") {
      qWriteBlock.style.display = "block";
      preview.style.display = "flex";
      if (pastAnswer) {
        const arr = Array.isArray(pastAnswer.value) ? pastAnswer.value : [];
        arr.forEach((word) => {
          const chip = document.createElement("div");
          chip.className = "sentence-chip";
          chip.innerText = word;
          preview.appendChild(chip);
        });
      } else {
        wordsBank.style.display = "flex";
        setupSentenceOrderGame(qData);
        footer.classList.add("show");
        checkBtn.style.display = "inline-flex";
      }
    }

    if (pastAnswer) {
      triggerFeedback(pastAnswer.isCorrect, qData.explain);
    }

    renderNavigatorGrid();
    saveQuizCheckpoint();
  }

  function renderMcqOptions(qData, pastAnswer) {
    const qOptionsBlock = document.getElementById("q-options-block");
    qData.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-key">${String.fromCharCode(65 + idx)}</span><span>${window.EP.Leaderboard.escapeHtml(opt)}</span>`;

      if (pastAnswer) {
        btn.disabled = true;
        if (pastAnswer.isCorrect && idx === pastAnswer.value) {
          btn.classList.add("correct");
        } else if (!pastAnswer.isCorrect) {
          if (idx === pastAnswer.value) btn.classList.add("wrong");
          if (idx === qData.answer) btn.classList.add("correct");
        }
      } else {
        btn.onclick = () => handleMultipleChoice(idx, btn, qData.answer);
      }
      qOptionsBlock.appendChild(btn);
    });
  }

  function handleMultipleChoice(chosenIdx, clickedBtn, correctIdx) {
    document.querySelectorAll(".option-btn").forEach((b) => {
      b.disabled = true;
    });
    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    const isCorrect = chosenIdx === correctIdx;

    if (isCorrect) {
      currentQuiz.correct++;
      clickedBtn.classList.add("correct");
    } else {
      currentQuiz.wrong++;
      clickedBtn.classList.add("wrong");
      const items = document.querySelectorAll(".option-btn");
      if (items[correctIdx]) items[correctIdx].classList.add("correct");
      loseHeart();
    }

    currentQuiz.userAnswers[currentQuiz.currentIndex] = {
      value: chosenIdx,
      isCorrect: isCorrect
    };
    saveQuizCheckpoint();
    renderNavigatorGrid();
    triggerFeedback(isCorrect, qData.explain);
  }

  function checkWriteOrOrderAnswer() {
    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    let isCorrect = false;
    let savedValue = null;

    if (qData.type === "blank") {
      const inputEl = document.getElementById("text-answer-input");
      const ans = inputEl.value.trim().toLowerCase();
      if (!ans) return;

      savedValue = ans;
      const correctAns = qData.answer;
      if (Array.isArray(correctAns)) {
        isCorrect = correctAns.map((c) => c.toLowerCase()).includes(ans);
      } else {
        isCorrect = ans === String(correctAns).toLowerCase();
      }

      inputEl.disabled = true;
      inputEl.className = isCorrect ? "blank-input correct-input" : "blank-input wrong-input";
    } else if (qData.type === "order") {
      const chips = document.querySelectorAll("#sentence-preview .sentence-chip");
      const arranged = Array.from(chips).map((c) => c.innerText);
      if (arranged.length === 0) return;

      savedValue = arranged;
      isCorrect =
        arranged.length === qData.correctOrder.length &&
        arranged.every((w, i) => w === qData.correctOrder[i]);
    }

    document.getElementById("check-btn").style.display = "none";
    if (isCorrect) {
      currentQuiz.correct++;
    } else {
      currentQuiz.wrong++;
      loseHeart();
    }

    currentQuiz.userAnswers[currentQuiz.currentIndex] = {
      value: savedValue,
      isCorrect: isCorrect
    };
    saveQuizCheckpoint();
    renderNavigatorGrid();
    triggerFeedback(isCorrect, qData.explain);
  }

  function setupMatchingGame(qData, pastAnswer) {
    const lCol = document.getElementById("match-left");
    const rCol = document.getElementById("match-right");
    lCol.innerHTML = "";
    rCol.innerHTML = "";

    if (pastAnswer) {
      qData.left.forEach((item) => {
        const lDiv = document.createElement("div");
        lDiv.className = `match-item ${pastAnswer.isCorrect ? "matched" : "wrong-match"}`;
        lDiv.innerText = item;
        lCol.appendChild(lDiv);

        const rDiv = document.createElement("div");
        rDiv.className = `match-item ${pastAnswer.isCorrect ? "matched" : "wrong-match"}`;
        rDiv.innerText = qData.pairs[item];
        rCol.appendChild(rDiv);
      });
      return;
    }

    const shuffledRight = [...qData.right].sort(() => Math.random() - 0.5);

    qData.left.forEach((item) => {
      const div = document.createElement("div");
      div.className = "match-item";
      div.innerText = item;
      div.onclick = () => selectLeftMatch(item, div);
      lCol.appendChild(div);
    });

    shuffledRight.forEach((item) => {
      const div = document.createElement("div");
      div.className = "match-item";
      div.innerText = item;
      div.onclick = () => selectRightMatch(item, div);
      rCol.appendChild(div);
    });
  }

  function selectLeftMatch(val, element) {
    if (element.classList.contains("matched")) return;
    document.querySelectorAll("#match-left .match-item").forEach((i) => {
      i.classList.remove("selected-match");
    });
    element.classList.add("selected-match");
    currentQuiz.selectedMatchLeft = { val: val, el: element };
  }

  function selectRightMatch(val, element) {
    if (element.classList.contains("matched") || !currentQuiz.selectedMatchLeft) return;

    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    const correctPartner = qData.pairs[currentQuiz.selectedMatchLeft.val];

    if (val === correctPartner) {
      element.classList.add("matched");
      currentQuiz.selectedMatchLeft.el.classList.remove("selected-match");
      currentQuiz.selectedMatchLeft.el.classList.add("matched");
      currentQuiz.matchesMade[currentQuiz.selectedMatchLeft.val] = val;
      currentQuiz.selectedMatchLeft = null;

      if (Object.keys(currentQuiz.matchesMade).length === qData.left.length) {
        currentQuiz.correct++;
        currentQuiz.userAnswers[currentQuiz.currentIndex] = {
          value: "matched",
          isCorrect: true
        };
        saveQuizCheckpoint();
        renderNavigatorGrid();
        triggerFeedback(true, qData.explain);
      }
    } else {
      element.classList.add("wrong-match");
      currentQuiz.selectedMatchLeft.el.classList.add("wrong-match");
      currentQuiz.wrong++;
      loseHeart();

      document.querySelectorAll(".match-item").forEach((i) => {
        i.onclick = null;
      });
      currentQuiz.userAnswers[currentQuiz.currentIndex] = {
        value: "failed",
        isCorrect: false
      };
      saveQuizCheckpoint();
      renderNavigatorGrid();
      triggerFeedback(false, qData.explain);
    }
  }

  function setupSentenceOrderGame(qData) {
    const bank = document.getElementById("sentence-words");
    const preview = document.getElementById("sentence-preview");
    bank.innerHTML = "";
    preview.innerHTML = "";

    const shuffledWords = [...qData.words].sort(() => Math.random() - 0.5);
    shuffledWords.forEach((word) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "word-chip";
      chip.innerText = word;
      chip.onclick = () => {
        if (chip.classList.contains("used")) return;
        chip.classList.add("used");

        const pChip = document.createElement("button");
        pChip.type = "button";
        pChip.className = "sentence-chip";
        pChip.innerText = word;
        pChip.onclick = () => {
          chip.classList.remove("used");
          pChip.remove();
        };
        preview.appendChild(pChip);
      };
      bank.appendChild(chip);
    });
  }

  function useHint() {
    if (currentQuiz.hintsLeft <= 0) return;
    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    const hintBanner = document.getElementById("quiz-hint-banner");

    if (qData.type === "mcq" || qData.type === "dialogue") {
      const btns = document.querySelectorAll(".option-btn");
      const wrongIndices = [];
      btns.forEach((b, idx) => {
        if (idx !== qData.answer && !b.classList.contains("hint-hidden") && !b.disabled) {
          wrongIndices.push(idx);
        }
      });

      if (wrongIndices.length > 0) {
        const pick = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
        btns[pick].classList.add("hint-hidden");
        currentQuiz.hintsLeft--;
      }
      if (qData.hint) {
        hintBanner.innerText = `💡 Hint: ${qData.hint}`;
        hintBanner.classList.add("show");
      }
    } else {
      hintBanner.innerText = `💡 Hint: ${qData.hint || qData.explain}`;
      hintBanner.classList.add("show");
      currentQuiz.hintsLeft--;
    }

    document.getElementById("hint-count").innerText = currentQuiz.hintsLeft;
    document.getElementById("hint-btn").disabled = currentQuiz.hintsLeft <= 0;
    saveQuizCheckpoint();
  }

  function triggerFeedback(isCorrect, explanation) {
    const footer = document.getElementById("quiz-footer");
    footer.className = `quiz-footer show ${isCorrect ? "is-correct" : "is-wrong"}`;
    document.getElementById("feedback-copy").style.display = "block";
    document.getElementById("fb-title").innerText = isCorrect ? t("correctTitle") : t("wrongTitle");
    document.getElementById("fb-text").innerText = explanation || "";
    document.getElementById("check-btn").style.display = "none";
    document.getElementById("next-btn").style.display = "inline-flex";
  }

  function nextQuestion() {
    let nextIdx = -1;
    for (let i = 0; i < currentQuiz.questions.length; i++) {
      if (!currentQuiz.userAnswers[i]) {
        nextIdx = i;
        break;
      }
    }

    if (nextIdx !== -1) {
      currentQuiz.currentIndex = nextIdx;
      showQuestion();
    } else {
      finishQuiz();
    }
  }

  async function finishQuiz() {
    clearInterval(currentQuiz.timerInterval);
    currentQuiz.timerInterval = null;

    const total = currentQuiz.questions.length;
    const scorePercent = Math.round((currentQuiz.correct / total) * 100);
    const lvlConfig = window.EP.levelsData[currentQuiz.level];
    const isPassed = scorePercent >= lvlConfig.minScore;
    const alreadyCleared = playerState.completedLevels.includes(currentQuiz.level);

    document.getElementById("res-score").innerText = `${scorePercent}%`;
    document.getElementById("res-time").innerText = document.getElementById("q-timer").innerText;
    document.getElementById("res-correct").innerText = currentQuiz.correct;
    document.getElementById("res-wrong").innerText = currentQuiz.wrong;

    playerState.totalQuizzesPlayed++;
    playerState.totalQuestionsAnswered += total;
    playerState.totalQuestionsCorrect += currentQuiz.correct;

    const xpEl = document.getElementById("res-xp");

    if (isPassed) {
      playerState.totalQuizzesWon++;
      let xpEarned = 0;
      if (!alreadyCleared) {
        xpEarned = Math.max(Math.round(lvlConfig.xp * 0.5), lvlConfig.xp - currentQuiz.wrong * 2);
        if (currentQuiz.wrong === 0) xpEarned += 15;
        playerState.completedLevels.push(currentQuiz.level);
      } else {
        xpEarned = Math.max(5, lvlConfig.replayXp - currentQuiz.wrong * 2);
      }

      playerState.xp += xpEarned;

      document.getElementById("res-emoji").innerText = currentQuiz.wrong === 0 ? "👑" : "🏆";
      document.getElementById("res-title").innerText =
        currentQuiz.wrong === 0 ? t("perfectScore") : t("levelComplete");
      document.getElementById("res-sub").innerText = t("passedDesc", {
        name: lvlConfig.name,
        score: scorePercent
      });
      xpEl.innerText =
        currentQuiz.wrong === 0 && !alreadyCleared
          ? t("xpEarnedBonus", { xp: xpEarned })
          : t("xpEarned", { xp: xpEarned });
      xpEl.style.display = "block";
    } else {
      document.getElementById("res-emoji").innerText = "📘";
      document.getElementById("res-title").innerText = t("keepPracticing");
      document.getElementById("res-sub").innerText = t("failedDesc", {
        min: lvlConfig.minScore,
        name: lvlConfig.shortName
      });
      xpEl.style.display = "none";
    }

    clearQuizCheckpoint(currentQuiz.level);
    saveGame();
    switchTab("result");

    await window.EP.Leaderboard.syncPlayerScore(playerState);
    applyProfileData();
  }

  function retryQuiz() {
    clearQuizCheckpoint(currentQuiz.level);
    startQuiz(currentQuiz.level);
  }

  /* ================= LEADERBOARD RENDER ================= */
  async function loadAndRenderLeaderboard() {
    const podiumEl = document.getElementById("lb-podium");
    const listEl = document.getElementById("lb-list");

    listEl.innerHTML = `<div class="card" style="text-align:center; color:var(--text-muted);">${t("loadingRankings")}</div>`;
    podiumEl.innerHTML = "";

    const result = await window.EP.Leaderboard.fetchLeaderboard();
    const entries = result.entries || [];

    if (entries.length === 0) {
      listEl.innerHTML = `<div class="card" style="text-align:center; color:var(--text-muted);">${t("emptyLb")}</div>`;
      return;
    }

    // Top 3 Podium (#2 left, #1 center, #3 right)
    const podiumOrder = [
      { idx: 1, medal: "🥈", cls: "rank-2" },
      { idx: 0, medal: "🥇", cls: "rank-1" },
      { idx: 2, medal: "🥉", cls: "rank-3" }
    ];

    podiumOrder.forEach((slot) => {
      const item = entries[slot.idx];
      if (!item) return;
      const tier = window.EP.getTierForXp(item.xp);
      const card = document.createElement("div");
      card.className = `podium-card ${slot.cls}`;
      card.innerHTML = `
        <div class="podium-medal">${slot.medal}</div>
        <div class="podium-avatar">${window.EP.Leaderboard.escapeHtml(item.name.charAt(0))}</div>
        <div class="podium-name">${window.EP.Leaderboard.escapeHtml(item.name)}</div>
        <div style="font-size:0.74rem; color:var(--text-muted); margin-top:2px;">${tier.badgeIcon} ${tier.name}</div>
        <div class="podium-xp">${item.xp} XP</div>
      `;
      podiumEl.appendChild(card);
    });

    // Full List
    listEl.innerHTML = "";
    const myName = (playerState.name || "").toLowerCase().trim();

    entries.forEach((item, index) => {
      const isMe = myName && item.name.toLowerCase().trim() === myName;
      const tier = window.EP.getTierForXp(item.xp);
      const row = document.createElement("div");
      row.className = `lb-row ${isMe ? "is-me" : ""}`;
      row.innerHTML = `
        <div class="lb-rank">#${index + 1}</div>
        <div class="lb-player">
          <div class="lb-name">${window.EP.Leaderboard.escapeHtml(item.name)}${isMe ? t("youTag") : ""}</div>
          <div class="lb-sub">${t("levelsClearedRow", { n: item.completedCount || 0 })}</div>
        </div>
        <span class="tier-pill">${tier.badgeIcon} ${tier.name}</span>
        <div class="lb-xp">${item.xp} XP</div>
      `;
      listEl.appendChild(row);
    });
  }

  /* ================= STARFIELD BACKGROUND ================= */
  function initStarsCanvas() {
    const c = document.getElementById("stars-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const stars = [];

    function resize() {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: Math.random() * 1.5 + 0.5,
        t: Math.random() * Math.PI,
        speed: Math.random() * 0.4 + 0.1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#ffffff";
      stars.forEach((s) => {
        s.t += 0.015;
        s.y += s.speed;
        if (s.y > c.height) {
          s.y = 0;
          s.x = Math.random() * c.width;
        }
        ctx.globalAlpha = 0.2 + (Math.sin(s.t) + 1) * 0.4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    draw();
  }

  /* ================= EVENT WIRING ================= */
  window.addEventListener("DOMContentLoaded", () => {
    initStarsCanvas();
    setLanguage(currentLang);

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-set-lang")));
    });

    document.getElementById("tab-login").onclick = () => switchAuthTab("login");
    document.getElementById("tab-signup").onclick = () => switchAuthTab("signup");
    document.getElementById("go-signup").onclick = () => switchAuthTab("signup");
    document.getElementById("go-login").onclick = () => switchAuthTab("login");

    document.getElementById("form-login").addEventListener("submit", handleLogin);
    document.getElementById("form-signup").addEventListener("submit", handleSignUp);

    document.querySelectorAll(".toggle-pw-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-target"));
        if (!target) return;
        const isHidden = target.type === "password";
        target.type = isHidden ? "text" : "password";
        btn.innerText = isHidden ? t("hide") : t("show");
      });
    });

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.getElementById("btn-logout-desktop").onclick = requestLogout;
    document.getElementById("btn-logout-profile").onclick = requestLogout;
    document.getElementById("btn-delete-account").onclick = requestDeleteAccount;
    document.getElementById("btn-refresh-lb").onclick = loadAndRenderLeaderboard;

    document.getElementById("btn-quiz-exit").onclick = () => {
      saveQuizCheckpoint();
      switchTab("learn");
    };

    document.getElementById("q-nav-toggle").onclick = () => {
      document.getElementById("q-nav-drawer").classList.toggle("open");
    };

    document.getElementById("hint-btn").onclick = useHint;
    document.getElementById("check-btn").onclick = checkWriteOrOrderAnswer;
    document.getElementById("next-btn").onclick = nextQuestion;

    document.getElementById("text-answer-input").addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const checkBtn = document.getElementById("check-btn");
        if (checkBtn.style.display !== "none") checkWriteOrOrderAnswer();
      }
    });

    document.getElementById("btn-res-learn").onclick = () => switchTab("learn");
    document.getElementById("btn-res-retry").onclick = retryQuiz;
    document.getElementById("btn-res-lb").onclick = () => switchTab("leaderboard");

    // Auto-restore last session on page refresh
    try {
      const rawSession = localStorage.getItem(SESSION_KEY);
      if (rawSession) {
        const session = JSON.parse(rawSession);
        if (session && session.username) {
          enterSession(session.username);
        }
      }
    } catch (e) {
      // Ignore invalid session JSON
    }
  });
})();
