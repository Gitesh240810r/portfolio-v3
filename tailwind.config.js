/** @type {import('tailwindcss').Config} */
// Single source of truth for design tokens.
// Every color/font utility used in JSX must be declared here or in index.css.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070b", // page background
          900: "#090d13", // panel
          850: "#0c121b", // raised panel
          800: "#111a26", // hover / inset
        },
        accent: {
          DEFAULT: "#22d3ee", // cyan — fills, icons, focus
          soft: "#7dd3fc", // cyan-300 — small text on dark (contrast-safe)
          deep: "#0891b2", // gradients / glows
        },
        mist: "#9fb0c3", // secondary text on ink-950 (AA on dark)
      },
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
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
