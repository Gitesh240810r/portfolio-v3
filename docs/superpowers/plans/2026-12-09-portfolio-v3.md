# Portfolio v3 (Dark Product-Lab) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task inline in this session.

**Goal:** Rebuild the portfolio from scratch as a coherent dark "product-lab" one-pager (Hero, About, Skills, Projects, Contact) with a real design-token system, locally installed fonts, varied motion, and placeholder content centralized in one config file.

**Architecture:** Fresh Vite + React + TS scaffold in a new repo (`portfolio-v3`, never reusing an old repo name). Tailwind v3 tokens in `tailwind.config.js` are the single source of truth (the v2 failure: tokens declared in CSS variables but never wired into Tailwind, `dark:` with no class strategy, nonexistent `accent`/`dark` colors). Hand-built primitives first; Magic UI components (Marquee, DotPattern, BorderBeam, NumberTicker — adapted from the official registry to Tailwind v3 + `motion/react`) only for decorative moments. Radix Dialog for project details so focus trap / ESC / scroll-lock are correct. Three.js hero geometry lazy-loaded.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS 3.4.19, motion (Magic UI registry target), lucide-react, @react-three/fiber + three, @radix-ui/react-dialog, @fontsource fonts (Rajdhani / Inter / JetBrains Mono, installed locally — no runtime Google Fonts CDN).

**Spec:** User direction B (dark product-lab) + placeholders, approved in conversation 2026-12-09. Past mistakes to avoid are listed in Global Constraints.

## Global Constraints

- New repo, new name (`portfolio-v3`); never overwrite `portfolio`, `portfolio-v2`, or `portfolio-2026`.
- Every color/font utility used in JSX must exist in `tailwind.config.js` (no `accent`/`dark-*` phantom classes, no undefined `section-small`).
- Fonts installed via `@fontsource/*` npm packages and imported in `main.tsx`; no `@import url(...)` to Google Fonts.
- Dark-only theme for this direction (no half-wired light/dark toggle).
- One reveal system (`Reveal` primitive + MotionConfig `reducedMotion="user"`); no duplicate CSS/inline reveal implementations.
- Placeholder identity/contact/project data lives only in `src/config/site.ts` + `src/data/content.ts`, each value marked REPLACE.
- No stock photos with fake case-study claims: project visuals are abstract product-UI mock panels built in CSS.
- Icons are real Lucide icons with meaning per skill (no generic repeated `Code`); no emojis in UI.
- Verify with `tsc -b && vite build` and a manual dev-server smoke check before pushing.

## Review Focus

- Token wiring: accent text/borders/focus rings must actually render (check built CSS contains the utilities).
- Mobile: 3D panel, bento grid, and dialogs must not overflow or trap scroll.
- Keyboard: dialog focus trap/ESC, visible focus rings, skip-to-content link.
- Reduced motion: marquee, 3D rotation, and reveals must calm down under `prefers-reduced-motion`.
- Contact form: empty/invalid submit shows inline errors; valid submit composes a real `mailto:` (no fake "sent" state).

---

### Task 1: Scaffold, dependencies, tokens, fonts

**Files:**
- Install deps into `portfolio-v3` (tailwind 3.4.19, postcss, autoprefixer, motion, lucide-react, three, @react-three/fiber, @radix-ui/react-dialog, clsx, tailwind-merge, @fontsource/rajdhani|inter|jetbrains-mono; dev: @types/three)
- Create: `tailwind.config.js`, `postcss.config.js`, `src/index.css`, `src/lib/cn.ts`, `src/config/site.ts`, `src/data/content.ts`
- Modify: `index.html` (title, meta, dark background), `src/main.tsx` (local font imports)

**Interfaces:**
- Produces: `cn(...inputs)` helper; `site` config object (name, role, email, location, socials, availability); `projects`, `skills` typed arrays.
- Tailwind theme: colors `ink` (950/900/850/800), `accent` (DEFAULT #22d3ee, soft #7dd3fc, deep #0ea5e9), `mist` (muted text #94a3b8); fonts `display`/`sans`/`mono`; keyframes `marquee`.

- [ ] Install dependencies; confirm `@fontsource/rajdhani@5` exists on npm.
- [ ] Write tokens + base CSS (focus-visible ring, selection, scrollbar, reduced-motion media query).
- [ ] Run `npm run build` — passes (placeholder App still allowed).

### Task 2: Primitives + adapted Magic UI components

**Files:**
- Create: `src/components/ui/Reveal.tsx`, `src/components/ui/Section.tsx` (Container, Eyebrow, SectionHeader), `src/components/magic/Marquee.tsx`, `DotPattern.tsx`, `BorderBeam.tsx`, `NumberTicker.tsx`

**Interfaces:**
- Consumes: `cn` from Task 1; `motion/react`.
- Produces: `Reveal({variant?, delay?, className, children})`; `SectionHeader({index, eyebrow, title, blurb})`; Magic UI components with registry-compatible props.

- [ ] Adapt the four registry components to Tailwind v3 syntax (`gap-[var(--gap)]`, `bg-gradient-to-l`, arbitrary mask values) and `motion/react` imports.
- [ ] Build passes.

### Task 3: Sections (Navbar, Hero+3D, About, Skills, Projects+Dialog, Contact, Footer)

**Files:**
- Create: `src/components/Navbar.tsx`, `src/components/Hero3D.tsx`, `src/sections/{Hero,About,Skills,Projects,Contact,Footer}.tsx`, `src/components/ProjectDialog.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: primitives, Magic UI, `site`/`projects`/`skills` data, Radix Dialog, lazy `Hero3D`.
- Produces: complete one-page site; scrollspy nav; project dialog; mailto-composing contact form with inline validation.

- [ ] Hero: oversized Rajdhani headline, availability badge, dual CTAs, stats row with `NumberTicker`, bordered 3D panel with corner labels and `DotPattern` backdrop.
- [ ] Skills: asymmetric bento grid, distinct Lucide icon per skill, animated level bars.
- [ ] Projects: featured card with `BorderBeam` + CSS product-mock visual; remaining projects varied; click opens Radix dialog.
- [ ] Contact: channel list from config + form with inline errors and `mailto:` compose.
- [ ] Run `npm run build` — clean.

### Task 4: Verify, repo, push

- [ ] `npm run build` clean; grep built CSS for accent utilities to prove tokens are wired.
- [ ] Start dev server, curl smoke check (200 + title present), check console errors if browser tool available.
- [ ] `git init`, commit, create NEW GitHub repo `portfolio-v3` via API as `Gitesh240810r`, push `main`. Warn user the previously exposed token should be rotated.
