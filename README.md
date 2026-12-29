# PulseStream — Collaborative Music Streaming App

Starter repository for the **Music Streaming App** team project built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Redux Toolkit**, **JSON Server**, and **Jest + React Testing Library**.

---

## Team Feature Ownership

| Student | Area | Primary Folders / Routes |
|---|---|---|
| **Vidhi** | Home, Albums, Likes, Tag Filter | `src/app/page.tsx`, `src/app/album/[id]`, `src/app/library`, `src/features/home` |
| **Yashika** | Themes, Artists, Search, Streaks & Badges | `src/app/artist/[id]`, `src/app/search`, `src/app/stats`, `src/store/slices/themeSlice.ts`, `src/features/search` |
| **Vanshika Dhawan** | Persistent Player, Queue, Keyboard/Media Keys, Crossfade, Sleep Timer, Equalizer | `src/components/player/PlayerBar.tsx`, `src/store/slices/playerSlice.ts`, `src/features/player` |
| **Vanshika Bhatia** | Playlists, Drag & Drop, Right-Click Menu, Rule Playlists, Album Colour Theme, Synced Lyrics, Share Card | `src/app/playlists`, `src/app/playlists/[id]`, `src/store/slices/librarySlice.ts`, `src/features/playlists` |
| **Arnav Agarwal** | Video Mode (YouTube), Music APIs, Listening Stats, Audio Visualizer, Listen Together Sync, CI/Deploy | `src/app/video`, `src/app/stats`, `src/services/api.ts`, `src/features/video` |

> **Project Rules:**
> - No AI APIs, AI models, or personalised recommendations.
> - The YouTube IFrame Player must stay visible in Video mode. Crossfade, equalizer, and audio visualizer work in audio mode only.
> - Never commit `.env` or `.env.local` files containing API keys.

---

## Getting Started (First-Time Setup)

1. **Clone the repository**
   ```bash
   git clone https://github.com/BL-ARPITKANWAR/MUSIC_APP_UI_ER_BATCH.git
   cd MUSIC_APP_UI_ER_BATCH
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys in `.env.local` when needed.

4. **Run the app + local JSON Server**
   ```bash
   npm run dev:all
   ```
   - Next.js app: http://localhost:3000
   - JSON Server API: http://localhost:3001/songs

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run server` | Start JSON Server on port `3001` (`db.json`) |
| `npm run dev:all` | Run Next.js and JSON Server together |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npm test` | Run Jest + React Testing Library tests |
| `npm run build` | Build production bundle |

---

## Daily Git Workflow for Students

Follow these steps every day so everyone can push their daily task changes cleanly without overwriting each other's work:

1. **Sync `main` before starting today's task**
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Create a feature branch for your task**
   ```bash
   git checkout -b feat/<your-name>-<short-task>
   # Example: git checkout -b feat/vidhi-tag-filter
   ```

3. **Work on your task, then verify checks pass**
   ```bash
   npm run lint
   npm run typecheck
   npm test
   ```

4. **Commit and push your branch**
   ```bash
   git add .
   git commit -m "feat(vidhi): add song tag filter chips"
   git push -u origin feat/<your-name>-<short-task>
   ```

5. **Open a Pull Request (PR)** on GitHub into `main` for review and merge.