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
    "I'm a software engineering student who ships clean, fast, maintainable web apps for freelance clients — React, TypeScript, and Node.js, AI-assisted and human-reviewed end to end.",
  email: "hello@example.com", // REPLACE
  location: "India · Remote worldwide", // REPLACE
  availability: "Available for freelance projects",
  responseTime: "within 24 hours",
  socials: {
    github: "https://github.com/yourname", // REPLACE
    linkedin: "https://linkedin.com/in/yourname", // REPLACE
  },
} as const;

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
