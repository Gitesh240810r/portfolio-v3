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
          DEFAULT: "#22d3ee",
          soft: "rgb(var(--c-accent-soft) / <alpha-value>)",
          deep: "#0891b2",
        },
      },
      fontFamily: {
        cyber: ["Orbitron", "sans-serif"],
        display: ["Oxanium", "sans-serif"],
        sans: ["Poppins", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        michroma: ["Michroma", "sans-serif"],
        chakra: ["'Chakra Petch'", "sans-serif"],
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
