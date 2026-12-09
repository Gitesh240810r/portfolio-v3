# Portfolio v3 — dark product-lab

One-page portfolio for a student software engineer offering freelance web work.
Dark-first with a full light theme, built from scratch in a fresh repo.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS 3 (design tokens in `tailwind.config.js` + CSS variables in `src/index.css`)
- Motion (`motion/react`) for scroll reveals, nav locator, dialogs
- Three.js via React Three Fiber — lazy-loaded hero hologram + particle backdrop
- Radix UI Dialog for project case studies
- Magic UI components adapted to Tailwind v3: Marquee, DotPattern, BorderBeam (`src/components/magic/`)
- Fonts installed locally via Fontsource: Orbitron, Michroma, Chakra Petch (cyber display), Oxanium (headings),
  Poppins (body), JetBrains Mono (labels). Envato Elements fonts are subscription-licensed,
  so these are the closest free OFL equivalents.

## Run

```bash
npm install
npm run dev     # http://localhost:5173/
npm run build   # typecheck + production build
```

## Make it yours

Everything personal lives in two files:

- `src/config/site.ts` — name, email, socials, stats, tech strip
- `src/data/content.ts` — skills, projects, principles (all placeholder copy marked REPLACE)

Sections: Hero · About (scripted terminal) · Services · Skills · Projects · Contact.
Theme toggle persists in `localStorage` (`portfolio-v3-theme`); dark is the default.
