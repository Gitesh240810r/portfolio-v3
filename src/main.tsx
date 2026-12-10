import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Locally installed fonts (no runtime CDN dependency)
// Space Grotesk: geometric display for hero/headlines (variable, 300-700).
// DM Sans: humanist geometric for body/UI (variable, 400-700 + italic).
// JetBrains Mono: technical mono for code/data (variable, 400-700).
// Latin subsets only — the site is English.
import "@fontsource/space-grotesk/latin-300.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-400-italic.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);