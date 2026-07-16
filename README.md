# 🎮 Interview Quest: The Ultimate Placement Challenge

**Interview Quest** is an immersive futuristic 3D React game created for placement-prep seminars. It transforms interview preparation into a mission-based experience where students complete challenges, earn XP, level up, and unlock a golden offer letter at the end.

The project is fully frontend-only and runs entirely in the browser. There is no backend, no authentication, no database, and no external APIs. All game progress, including XP, levels, and mission completion, is stored in the browser using `localStorage`.

## Project Concept

The game is designed as a guided placement journey with a futuristic, cyberpunk-style interface. Students move through five missions that reflect common placement and interview topics, making the seminar more interactive and memorable than a traditional quiz or slide presentation.

Each mission focuses on a different stage of the hiring process, from resume evaluation to DSA questions, bug fixing, interview responses, and a final HR challenge. Completing all missions leads to a victory scene where the player unlocks the final offer letter.

## Gameplay Flow

1. **Landing** — A 3D hero scene introduces the world with floating futuristic elements and a start button.
2. **Mission Map** — Players see five glowing portals representing the missions. Missions unlock in sequence.
3. **Resume Portal** — Choose the stronger resume across multiple rounds.
4. **DSA Arena** — Answer multiple-choice coding and aptitude-style questions.
5. **Bug Hunter** — Identify bugs in code snippets and react to visual feedback.
6. **Interview Room** — Review interview-style questions and reveal the best answers.
7. **Final HR Boss** — Answer rapid-fire HR questions to defeat the final boss.
8. **Victory** — Unlock the golden offer letter, view rewards, and replay the experience.

## Core Features

- Immersive 3D placement-themed game experience.
- Five mission-based stages with progressive unlocking.
- XP and level progression system.
- Browser persistence using `localStorage`.
- Animated UI with a futuristic cyberpunk visual style.
- Static, customizable content stored in local data files.
- Frontend-only architecture with no backend dependencies.

## Tech Stack

- **React 18**
- **Vite**
- **React Router**
- **Three.js** via `@react-three/fiber`
- **@react-three/drei**
- **Framer Motion**
- **Plain CSS**

## Project Structure

```text
src/
├── components/   # Reusable UI and 3D components
├── context/      # Global game state and mission progress
├── data/         # Static mission data and question content
├── pages/        # Individual routes for each game screen
├── styles/       # Global theme and styling
└── utils/        # localStorage and XP/level helper functions
```

## Customization

All mission content is stored inside `src/data/*.js`, making the project easy to adapt for different placement seminars, workshops, or training sessions. Questions, resumes, bugs, and interview prompts can be updated without changing the main component logic.

## Purpose

This project is built to make placement preparation engaging, interactive, and visually memorable. Instead of presenting seminar content in a standard format, it gamifies the learning process and encourages students to participate actively through progression, rewards, and mission-based challenges.
