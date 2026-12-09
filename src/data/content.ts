// Placeholder content — REPLACE titles, copy, links, and levels with your real work.

export type SkillIcon = "atom" | "braces" | "palette" | "boxes" | "server" | "workflow";

export interface Skill {
  id: string;
  name: string;
  icon: SkillIcon;
  category: string;
  level: number; // 0–100
  summary: string;
  details: string;
  featured?: boolean;
}

export const skills: Skill[] = [
  {
    id: "react",
    name: "React",
    icon: "atom",
    category: "Frontend",
    level: 85,
    featured: true,
    summary: "Component architectures with hooks, context, and performance discipline.",
    details:
      "Functional components, custom hooks, memoization where it matters, and clean separation between data fetching, state, and presentation. Comfortable with React 19 patterns and server/client component boundaries.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "braces",
    category: "Language",
    level: 82,
    summary: "Type-safe codebases that catch bugs at compile time, not in production.",
    details:
      "Interfaces and generics, strict mode, utility types, and API contracts shared between frontend and backend so refactors stay safe.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: "palette",
    category: "Frontend",
    level: 90,
    summary: "Design-token-driven utility styling — no CSS soup, no specificity wars.",
    details:
      "Token systems in the Tailwind config, responsive mobile-first layouts, dark themes, and reusable component classes extracted only when a pattern truly repeats.",
  },
  {
    id: "threejs",
    name: "Three.js / R3F",
    icon: "boxes",
    category: "3D & Motion",
    level: 62,
    summary: "Lightweight WebGL moments that stay at 60fps and respect reduced motion.",
    details:
      "React Three Fiber scenes, lazy-loaded so 3D never blocks first paint, with pixel-ratio caps and pause-on-hidden-tab behavior.",
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: "server",
    category: "Backend",
    level: 75,
    summary: "REST APIs and CLIs with validation, auth, and rate limiting done properly.",
    details:
      "Express APIs with Zod validation, JWT auth, structured errors, and PostgreSQL via Prisma. Also shipped a published npm CLI tool.",
  },
  {
    id: "motion",
    name: "Motion",
    icon: "workflow",
    category: "3D & Motion",
    level: 84,
    summary: "Scroll reveals, layout transitions, and micro-interactions with intent.",
    details:
      "whileInView reveals with staggered delays, spring-based dialogs, and number tickers — always gated behind prefers-reduced-motion.",
  },
];

export type ProjectAccent = "cyan" | "violet" | "amber" | "emerald";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  role: string;
  year: string;
  accent: ProjectAccent;
  featured?: boolean;
  description: string;
  longDescription: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
}

const REPO = "https://github.com/yourname"; // REPLACE

export const projects: Project[] = [
  {
    id: "taskflow",
    title: "TaskFlow",
    tagline: "Freelance task & billing dashboard",
    role: "Design + build",
    year: "2025",
    accent: "cyan",
    featured: true,
    description:
      "A focused dashboard for solo freelancers to track tasks, billable hours, and client deliverables — without enterprise bloat.",
    longDescription:
      "Built for an independent contractor who outgrew spreadsheets. TaskFlow tracks tasks per client, logs billable time with one click, and exports timesheets as CSV. React + TypeScript frontend, local-first storage with an API sync layer, and a fully keyboard-navigable interface.",
    tech: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    liveUrl: "#",
    repoUrl: `${REPO}/taskflow`,
  },
  {
    id: "devfolio",
    title: "DevFolio",
    tagline: "Portfolio starter kit for engineers",
    role: "Product build",
    year: "2025",
    accent: "violet",
    description:
      "A reusable one-page portfolio template with 3D hero geometry, scroll animations, case-study dialogs, and a working contact flow.",
    longDescription:
      "Packaged as a starter kit for engineers entering freelancing. Includes a token-based design system, Radix-powered dialogs, lazy-loaded Three.js, and a config-first content model so buyers only edit one file.",
    tech: ["Vite", "React", "Three.js", "Radix UI"],
    liveUrl: "#",
    repoUrl: `${REPO}/devfolio`,
  },
  {
    id: "weather-cli",
    title: "Weather CLI",
    tagline: "Terminal weather, zero config",
    role: "Solo build · npm",
    year: "2024",
    accent: "amber",
    description:
      "A Node.js CLI that prints current conditions and a 3-day forecast for any city, with color-coded output and a configurable default location.",
    longDescription:
      "Commander.js parses flags, Axios talks to the Open-Meteo API, and Chalk renders condition-colored output. Results cache for 15 minutes to be kind to the API. Published to npm and used by a small team for deployment-day weather checks.",
    tech: ["Node.js", "TypeScript", "Commander.js", "Axios"],
    repoUrl: `${REPO}/weather-cli`,
  },
  {
    id: "portfolio-api",
    title: "Portfolio API",
    tagline: "Headless REST API for portfolio data",
    role: "Backend build",
    year: "2024",
    accent: "emerald",
    description:
      "Express + PostgreSQL API serving projects, skills, and contact submissions, with JWT admin auth, rate limiting, and Zod validation.",
    longDescription:
      "A small, well-tested API designed as a headless CMS for personal sites. Prisma models the data, JWT protects admin routes, express-rate-limit blunts abuse, and every payload is validated with Zod before it touches the database.",
    tech: ["Express", "PostgreSQL", "Prisma", "JWT", "Zod"],
    liveUrl: "#",
    repoUrl: `${REPO}/portfolio-api`,
  },
];

export const principles = [
  {
    icon: "braces" as SkillIcon,
    title: "Read before you write",
    body: "I study the existing codebase, conventions, and constraints first. New code should look like the code that's already there.",
  },
  {
    icon: "atom" as SkillIcon,
    title: "Small, testable pieces",
    body: "Functions and components that do one thing, named for what they do. If it can't be explained in a sentence, it gets split.",
  },
  {
    icon: "server" as SkillIcon,
    title: "Ship, then verify",
    body: "Every change gets built, type-checked, and smoke-tested before it reaches you. No 'works on my machine' surprises.",
  },
];
