# KidsFun Website Design Specification

**Date:** 2026-12-17  
**Brand:** KidsFun ("Play, Discover, Grow!")  
**Target Audience:** Children aged 3–10 (primary explorers) and their parents/caregivers (decision makers)  
**Deployment Target:** GitHub repository + Vercel production deployment

---

## 1. Visual System & Typography

- **Fonts (via `next/font/google`):**
  - Display headings: `Fredoka` (weights 500, 600, 700) — rounded, bubbly, legible for early readers.
  - Body & UI: `Nunito` (weights 500, 600, 700, 800) — friendly, open-counter sans-serif.
- **Color Palette (High-Contrast Kid-Safe Tokens):**
  - Canvas background: `#FFFDF7` (Warm Cream)
  - Secondary surface: `#FFF6E5` (Soft Butter) & `#FFFFFF` (Crisp Card White)
  - Primary Ink: `#1E1B4B` (Deep Indigo Navy — high contrast on light surfaces)
  - Muted Ink: `#475569` (Slate 600)
  - Accent Palette:
    - Sunshine Yellow: `#FFD166`
    - Coral Pop: `#FF6B6B`
    - Mint Splash: `#06D6A0`
    - Sky Blue: `#38BDF8`
    - Grape Violet: `#8B5CF6`
- **Tactile UI Language:**
  - Chunky `2px–3px` `#1E1B4B` borders paired with crisp offset shadows (`box-shadow: 0 5px 0 #1E1B4B`) that physically depress (`translateY(3px)` + reduced shadow) on hover/active tap.
  - Minimum `48px` tap targets on all interactive controls for child motor-skill accessibility.
  - Reduced-motion support (`MotionConfig reducedMotion="user"`) and optional soft Web Audio API sound effects (muted by default, one-tap toggle in the header).

---

## 2. Information Architecture & Sections

1. **Top Navigation (`src/components/Navbar.tsx`)**
   - Floating rounded pill navbar with KidsFun logo mark (custom SVG mascot badge), 4 icon-assisted section links (`Worlds`, `Play Lab`, `Parents`, `Join Free`), Sound FX toggle button, and responsive mobile menu drawer.
2. **Hero Section (`src/components/HeroSection.tsx`)**
   - Left column: Playful eyebrow pill, bold headline, concise kid + parent value proposition, dual squishy CTA buttons (`Start Playing Now` scrolling to Play Lab, `Parent Guide` scrolling to Parent Hub), and trust micro-badges (`Ad-Free`, `Ages 3–10`, `Educator Built`).
   - Right column: Interactive SVG Mascot Stage featuring *Bloop* (friendly star-monster) + floating *Pip* (rocket) and *Sunny* (owl) badges. Clicking/tapping *Bloop* cycles cheerful expressions/facts and triggers celebratory stars.
3. **Age-Band Learning Worlds (`src/components/WorldsExplorer.tsx`)**
   - Interactive age selector tabs: `3–5 Little Sprouts`, `6–8 Curious Builders`, `9–10 Young Inventors`.
   - Switching age bands animates and filters 4 curated learning world cards (Math, Science, Art & Music, Reading/Logic) with difficulty stars, sample activity preview modal/drawer, and "Try Mini-Challenge" quick action.
4. **Interactive Play Lab (`src/components/PlayLab.tsx`)**
   - Tabbed interactive playground with 3 playable browser mini-experiences (plus live Star Counter persisted in component state):
     - **Tab 1 — Bubble Pop Math (`src/components/games/BubbleMathGame.tsx`):** Shows a target sum or number challenge (adapted by difficulty) and 6 colorful floating bubbles; popping the right answer awards stars, advances the round, and shows celebratory feedback.
     - **Tab 2 — Rainbow Synth & Sticker Pad (`src/components/games/MusicStickerPad.tsx`):** 6 colorful pentatonic musical keys (synthesized cleanly via Web Audio API without external audio files) + interactive sticker stamping canvas where kids pick stickers (Rocket, Star, Dino, Rainbow, Robot, Planet) and tap anywhere on the board to place/clear them.
     - **Tab 3 — Wonder Flip Trivia (`src/components/games/WonderFlipCards.tsx`):** 3D CSS/Motion flip cards with kid-friendly science & space questions on the front and illustrated answers + fun facts on the back.
5. **Parent Trust, Safety & FAQ (`src/components/ParentsCorner.tsx`)**
   - 4 trust pillar cards (*100% Ad-Free & Safe*, *Designed by Educators*, *Healthy Screen-Time Pacing*, *Zero-Tracking Privacy*).
   - Interactive **FAQ Accordion** answering common parent questions with smooth height/opacity transitions.
6. **Free Starter Pass & Footer (`src/components/JoinSection.tsx`, `src/components/Footer.tsx`)**
   - Friendly form (Parent Email + Child's First Name + Age Band) with client-side validation (`src/lib/kidsfun-data.ts` helpers), instant celebratory confirmation state + confetti burst, and colorful illustrated wave footer.

---

## 3. Architecture & Data Flow

- **Next.js App Router (`src/app/layout.tsx`, `src/app/page.tsx`)**: Server-rendered shell loading Google Fonts (`Fredoka`, `Nunito`), SEO/OpenGraph metadata, and wrapping interactive client sections cleanly.
- **Sound Context (`src/lib/sound.ts`)**: Lightweight pure-browser Web Audio API utility generating soft pop, chime, success arpeggio, and pentatonic notes safely (no-ops cleanly in SSR or unsupported browsers, respects mute state).
- **Structured Content & Pure Game Logic (`src/lib/kidsfun-data.ts`, `src/lib/game-logic.ts`)**: Deterministic, unit-testable functions for age-band filtering, math round generation, answer checking, and starter-pass form validation.

---

## 4. Verification Strategy

- **Unit & Logic Tests (Vitest + React Testing Library):**
  - `src/lib/game-logic.test.ts`: Tests math challenge generation, answer validation, age-band world filtering, and starter-pass email/name validation.
  - `src/components/__tests__/PlayLab.test.tsx`: Verifies interactive tab switching, bubble pop score increment, and FAQ/age-tab interactions.
- **Static & Build Checks:** `npm run lint`, `npx tsc --noEmit`, `npm run build` must all pass with zero errors.
- **Live Browser Verification:** Start local dev server and inspect desktop + mobile views and interactive states via browser subagent before final deploy.

