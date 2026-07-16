# 🎮 Interview Quest: The Ultimate Placement Challenge

An immersive, futuristic 3D React game built for a placement-prep seminar. Students
progress through 5 missions — Resume Portal, DSA Arena, Bug Hunter, Interview Room,
and the Final HR Boss — to unlock a golden offer letter.

**No backend. No auth. No database. No APIs.** Everything (XP, level, mission
progress) is saved to the browser's `localStorage`.

## Tech Stack
- React 18 + Vite
- React Router (client-side routing between missions)
- Three.js via `@react-three/fiber`
- `@react-three/drei` (Stars, Sparkles, Float, Text helpers)
- Framer Motion (UI animation, page transitions, confetti)
- Plain CSS (cyberpunk/glassmorphism theme in `src/styles/global.css`)

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional local check of the production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel — it auto-detects Vite (build command `npm run build`,
   output directory `dist`).
3. `vercel.json` already includes the SPA rewrite rule so React Router routes
   (e.g. `/mission/dsa`) work correctly on refresh/deep link.

No environment variables or secrets are required.

## Folder structure

```
src/
  components/    Reusable UI + 3D pieces (Navbar, GlowButton, ProgressBar,
                 MissionPortal, AmbientBackground, Confetti, AchievementBadge...)
  context/       GameContext.jsx — global XP/level/mission state, persisted to
                 localStorage
  data/          Static question/content data for each mission
  pages/         One file per route/mission (Landing, MissionMap, Mission1Resume,
                 Mission2DSA, Mission3Bugs, Mission4Interview, Mission5Boss, Victory)
  styles/        global.css — the neon/glassmorphism design system
  utils/         storage.js — localStorage read/write + XP→level math
```

## Gameplay flow

1. **Landing** — 3D hero scene (floating keyboard, laptop, AI robot, binary
   particles, distant offer letter) with a "▶ Start Mission" button.
2. **Mission Map** — 3D space with 5 glowing portals. Green = completed,
   dark = locked, neon = unlocked. Missions must be completed in order.
3. **Mission 1 – Resume Portal** — pick the stronger of two resumes across
   3 rounds, earn XP, get a funny HR reaction.
4. **Mission 2 – DSA Arena** — 10 MCQs with a progress bar and combo-streak
   XP bonus.
5. **Mission 3 – Bug Hunter** — spot the bug in a holographic code snippet;
   correct answers trigger a particle explosion, wrong answers shake the
   screen.
6. **Mission 4 – Interview Room** — a 3D interviewer avatar; reveal the best
   answer for each question and watch the avatar react.
7. **Mission 5 – Final HR Boss** — 5 rapid-fire questions; every correct
   answer damages the boss's health bar until it's defeated.
8. **Victory** — golden 3D offer letter, confetti, achievement badges, and
   final score, with a "Play Again" button that resets local progress.

## Customizing content

All questions/resumes live in `src/data/*.js` — edit those files to swap in
your own seminar content without touching any component code.
