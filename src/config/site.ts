// ─────────────────────────────────────────────────────────────
// REPLACE: this is the ONLY file you need to edit to make the
// site yours. Everything (nav, hero, contact, footer) reads
// from here. Values below are placeholders.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Gitesh", // REPLACE
  role: "Software Engineer",
  headlineTop: "Building",
  headlineAccent: "reliable",
  headlineBottom: "web products",
  intro:
    "I'm a software engineering student who ships clean, fast, maintainable web apps for freelance clients — React, TypeScript, and Node.js end to end.",
  email: "hello@example.com", // REPLACE
  location: "India · Remote worldwide", // REPLACE
  availability: "Available for freelance projects",
  responseTime: "within 24 hours",
  socials: {
    github: "https://github.com/yourname", // REPLACE
    linkedin: "https://linkedin.com/in/yourname", // REPLACE
  },
} as const;

// Placeholder stats (REPLACE with real numbers). Suffix/prefix render around NumberTicker.
export const stats: { value: number; prefix?: string; suffix?: string; label: string }[] = [
  { value: 6, suffix: "+", label: "Projects shipped" },
  { value: 3, suffix: "", label: "Freelance clients" },
  { value: 24, suffix: "h", label: "Typical response time" },
  { value: 100, suffix: "%", label: "Type-checked code" },
];

export const techStrip = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Three.js",
  "Framer Motion",
  "PostgreSQL",
  "Vite",
];
