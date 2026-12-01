# Sunny Pandey — AI & Automation Engineer Portfolio

An interactive, single-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis, and React Three Fiber.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS with CSS custom properties (`#05060A` dark base, `#7C5CFF` electric violet, `#22D3EE` cyan, `#FFB547` warm amber)
- **Typography:** `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (code & telemetry labels)
- **Motion & 3D:** Framer Motion, GSAP + ScrollTrigger, Lenis smooth scroll, React Three Fiber (`Three.js`)

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (optional for live email delivery):

   ```bash
   cp .env.example .env.local
   ```

   - **Option A (Resend):** Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local` to send emails via `/api/contact`.
   - **Option B (Formspree):** Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` for client-side Formspree submission.
   - Without either key configured, `/api/contact` runs in preview mode and validates submissions cleanly without failing.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3005](http://localhost:3005) (or `http://localhost:3000` by default).

4. Run type-check and production build:

   ```bash
   npx tsc --noEmit && npm run build
   ```

## Editing Portfolio Content

All copy, metrics, project details, experience entries, skills, certifications, and links live in one file:

- **`data/content.ts`**

### Remaining `TODO` Items Before Launch

Search for `TODO` in `data/content.ts` (and `/public`) to fill in personal assets & links:

1. **Resume PDF:** Place `Sunny_Pandey_Resume.pdf` inside `/public/` and set `HERO_CONTENT.secondaryCta.isTodo = false`.
2. **Production Domain:** Update `SITE_CONFIG.url` in `data/content.ts` to your deployed Vercel URL for canonical Open Graph / JSON-LD metadata.

## Keyboard Easter Egg

Press **`K`** (or **`Cmd+K` / `Ctrl+K`**) anywhere on the page to open the quick-navigation Command Palette.

## Deploying to Vercel

1. Push this repository to GitHub (`PandeySunny`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is auto-detected as **Next.js**.
4. Add your environment variables (`RESEND_API_KEY` or `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) in **Project Settings → Environment Variables**.
5. Click **Deploy**.
