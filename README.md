# EnglishPractice

An interactive, mobile-friendly English & IT grammar learning web application inspired by Duolingo's progression system.

**Live Demo:** https://gideonsiahaan.github.io/EnglishPractice/

## Features
- **5 Progressive Levels (75 Questions):** Beginner, Intermediate, Advanced, Expert, and Master (15 questions per level, 80% accuracy required to unlock the next level).
- **5 Question Formats:** Multiple Choice, Dialogue Completion, Fill in the Blank, Word Matching, and Sentence Ordering.
- **Gamified Practice:** 5-heart system, hints, instant grammar explanations, XP rewards, and rank tiers (`Bronze` to `Legend`).
- **Account & Progress Persistence:** Username/password sign-up & login (SHA-256 hashed), auto-saved quiz checkpoints, and delete-account support.
- **Bilingual UI (EN / ID):** Instant English and Indonesian interface toggle.
- **Leaderboard:** Top-3 podium and ranked list with optional Firebase Realtime Database sync for global rankings.
- **Responsive Design:** Dedicated bottom navigation bar and distraction-free quiz layout for mobile devices.

## Tech Stack
- HTML5, CSS3 (Responsive / Mobile-First)
- Vanilla JavaScript
- LocalStorage & Firebase Realtime Database (REST API)
- Deployed on GitHub Pages

## Project Structure
```text
├── index.html
├── css/
│   └── style.css
└── js/
    ├── config.js
    ├── questions.js
    ├── leaderboard.js
    └── app.js
```

## Author
**Gideon Boloni Siahaan** — Computer Engineering, Politeknik Negeri Medan
