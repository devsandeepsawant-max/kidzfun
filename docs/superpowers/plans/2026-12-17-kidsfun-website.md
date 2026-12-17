# KidsFun Interactive Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy the responsive, interactive, kid-friendly **KidsFun** EdTech website with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion, backed by unit/UI tests, pushed to GitHub, and deployed live on Vercel.

**Architecture:** Server-rendered Next.js App Router layout with Google Fonts (`Fredoka`, `Nunito`), paired with modular client-side interactive islands (`HeroSection`, `WorldsExplorer`, `PlayLab` with 3 playable mini-games, `ParentsCorner`, `JoinSection`) powered by pure, unit-tested domain logic (`src/lib/game-logic.ts`) and Web Audio API sound synthesis (`src/lib/sound.ts`).

**Tech Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, `motion` (Framer Motion), `lucide-react`, `canvas-confetti`, Vitest, `@testing-library/react`.

**Spec:** `docs/superpowers/specs/2026-12-17-kidsfun-website-design.md`

## Global Constraints
- High-contrast kid-friendly palette on `#FFFDF7` warm cream with `#1E1B4B` primary ink.
- Minimum `48px` tap targets on interactive controls, full mobile/tablet/desktop responsiveness.
- Respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`) and keep Web Audio sound FX muted by default until toggled.
- Zero ESLint/TypeScript/build errors before GitHub push and Vercel deployment.

---

### Task 1: Project Setup, Dependencies & Test Runner
**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`

- [ ] Move scaffolded Next.js files from `kidsfun-tmp/` into workspace root (`d:\AI\kidsFun`).
- [ ] Install runtime & dev packages: `motion`, `lucide-react`, `canvas-confetti`, `@types/canvas-confetti`, `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
- [ ] Add `"test": "vitest run"` script to `package.json` and configure `vitest.config.ts` with `@/` alias + `jsdom`.
- [ ] Verify `npm run lint` and `npx vitest --version` work.

### Task 2: Pure Data & Game Logic (TDD)
**Files:**
- Create: `src/lib/game-logic.test.ts`
- Create: `src/lib/game-logic.ts`
- Create: `src/lib/kidsfun-data.ts`
- Create: `src/lib/sound.ts`

- [ ] Write failing unit tests in `src/lib/game-logic.test.ts` covering:
  - `createMathRound(difficulty)` returning valid target, equation prompt, and 6 distinct bubble options containing the exact answer.
  - `checkMathAnswer(round, pickedValue)` returning `true` for correct bubble and `false` otherwise.
  - `filterWorldsByAge(worlds, ageBand)` filtering worlds accurately.
  - `validateStarterPass({ childName, parentEmail, ageBand })` validating empty names, invalid emails, and valid inputs.
- [ ] Run `npm test` and confirm RED failure (`Cannot find module`).
- [ ] Implement `src/lib/game-logic.ts`, `src/lib/kidsfun-data.ts`, and `src/lib/sound.ts`.
- [ ] Run `npm test` and confirm GREEN pass.

### Task 3: Theme Tokens, Layout & Navigation Shell
**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Create: `src/components/SoundProvider.tsx`
- Create: `src/components/MascotIllustrations.tsx`
- Create: `src/components/Navbar.tsx`
- Create: `src/components/Footer.tsx`

- [ ] Configure `Fredoka` and `Nunito` Google Fonts and KidsFun CSS utility classes (tactile border/shadow `.kf-card` and `.kf-btn`, wavy dividers, playful dot grid) in `src/app/globals.css` and `src/app/layout.tsx`.
- [ ] Build `SoundProvider` (sound mute state + Web Audio trigger hook) and `MotionConfig reducedMotion="user"`.
- [ ] Build custom illustrated SVG mascots (`BloopMascot`, `PipRocket`, `SunnyOwl`) and responsive `Navbar` + `Footer`.

### Task 4: Hero & Age-Band Learning Worlds
**Files:**
- Create: `src/components/HeroSection.tsx`
- Create: `src/components/WorldsExplorer.tsx`

- [ ] Build `HeroSection` with animated mascot interaction (tap *Bloop* for expression changes, confetti burst, and fun facts) and dual squishy CTAs.
- [ ] Build `WorldsExplorer` with interactive `3–5`, `6–8`, `9–10` age-band tabs, animated world cards, and an interactive World Preview modal showing sample activities.

### Task 5: Interactive Play Lab (3 Mini-Games) + UI Tests (TDD)
**Files:**
- Create: `src/components/__tests__/PlayLab.test.tsx`
- Create: `src/components/games/BubbleMathGame.tsx`
- Create: `src/components/games/MusicStickerPad.tsx`
- Create: `src/components/games/WonderFlipCards.tsx`
- Create: `src/components/PlayLab.tsx`

- [ ] Write failing component tests in `src/components/__tests__/PlayLab.test.tsx` verifying tab switching (`Bubble Pop Math`, `Rainbow Synth & Stickers`, `Wonder Flip Cards`), math answer interaction incrementing stars, and sticker pad rendering.
- [ ] Run `npm test` to confirm RED failure.
- [ ] Implement the 3 playable games and tabbed `PlayLab` shell with shared star counter.
- [ ] Run `npm test` to confirm GREEN pass.

### Task 6: Parent Trust Hub, FAQ Accordion, Starter Pass & Page Assembly
**Files:**
- Create: `src/components/ParentsCorner.tsx`
- Create: `src/components/JoinSection.tsx`
- Modify: `src/app/page.tsx`

- [ ] Build `ParentsCorner` with 4 safety/trust cards and an accessible interactive FAQ accordion.
- [ ] Build `JoinSection` with starter-pass form validation, confetti celebration, and personalized welcome pass preview.
- [ ] Assemble `src/app/page.tsx` combining all sections cleanly.

### Task 7: Verification, Visual Check, GitHub Repo & Vercel Deploy
- [ ] Run `npm test`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` — verify all pass.
- [ ] Launch local dev server and verify rendered desktop & mobile views and interactive flows via browser subagent.
- [ ] Initialize git commit, create GitHub repository (`kidsfun-website` or `kidsFun`), push to `main`, and deploy to Vercel production.

