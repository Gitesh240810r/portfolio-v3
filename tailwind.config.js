/** @type {import('tailwindcss').Config} */
// Single source of truth for design tokens.
// Theme colors are CSS variables (RGB triples) defined in index.css :root / .dark,
// so light/dark share every component class — only the variables flip.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        page: "rgb(var(--c-page) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        raised: "rgb(var(--c-raised) / <alpha-value>)",
        fg: "rgb(var(--c-fg) / <alpha-value>)",
        mist: "rgb(var(--c-mist) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        fill: "rgb(var(--c-fill) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          soft: "rgb(var(--c-accent-soft) / <alpha-value>)",
          deep: "rgb(var(--c-accent-deep) / <alpha-value>)",
        },
        onaccent: "rgb(var(--c-on-accent) / <alpha-value>)",
        termaccent: "rgb(var(--c-terminal-accent) / <alpha-value>)",
      },
      boxShadow: {
        float: "0 1px 2px rgb(0 0 0 / 0.08), 0 16px 40px -16px rgb(0 0 0 / 0.45)",
        "float-lg": "0 2px 4px rgb(0 0 0 / 0.08), 0 24px 56px -20px rgb(0 0 0 / 0.55)",
        glow: "0 8px 24px -8px rgb(var(--c-accent) / 0.55)",
      },
      fontFamily: {
        // Site-wide: Sora (display + body) and JetBrains Mono.
        // Orbitron/Poppins are hero-headline only (user request).
        display: ["Sora", "sans-serif"],
        sans: ["Sora", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        orbitron: ["Orbitron", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee var(--duration,40s) linear infinite",
      },
    },
  },
  plugins: [],
};
