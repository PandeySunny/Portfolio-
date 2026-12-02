# Sunny Pandey — AI & Automation Engineer Portfolio

An editorial, light/dark-aware portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and `next-themes`.

## Architecture & Design System

- **Tokens:** `src/styles/tokens.css` mapped into `tailwind.config.ts` (`--bg`, `--surface`, `--border`, `--text`, `--muted`, `--accent`, `--accent-hover`, `--accent-soft`, `--success`).
- **Typography:** `Instrument Serif` (editorial headlines with italic emphasis), `Inter` (16–18px body), `JetBrains Mono` (labels, section indices, telemetry).
- **Theme Support:** `next-themes` (`class` strategy, `defaultTheme="system"`) with a header `ThemeToggle`.
- **Structure:**
  - `data/content.ts` — Single source of truth for all copy, metrics, case studies, experience, capability matrix, and certifications.
  - `src/components/layout/` — `Header`, `SideRail` (`01–06` scroll index), `Footer`.
  - `src/components/sections/` — `Hero`, `VoiceAgentConsole`, `ProofRow`, `About`, `Projects`, `ArchitectureDiagram`, `CareVoiceMockUI`, `CaseStudyView`, `Experience`, `Capabilities`, `Contact`.
  - `src/app/projects/[slug]/page.tsx` — Dedicated static-generated case study pages.

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure optional contact delivery environment variables:

   ```bash
   cp .env.example .env.local
   ```

   - Set `RESEND_API_KEY` (server `/api/contact`) or `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (client). Without either key, `/api/contact` runs cleanly in validated preview mode.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Run checks and production build:

   ```bash
   npx tsc --noEmit && npm run lint && npm run build
   ```

## Remaining `TODO` Assets

1. **CareVoice 360 Media:** Add real product screenshots or demo video to replace the `"Illustrative UI"` placeholder note in `CareVoiceMockUI.tsx` and `PROJECTS[0].liveDemoLabel`.
2. **Production Domain:** Update `SITE_CONFIG.url` in `data/content.ts` for canonical Open Graph & JSON-LD metadata.
