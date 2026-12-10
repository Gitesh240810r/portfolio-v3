import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Two families only, locally installed (no runtime CDN), latin subsets.
// Sora: geometric, squared terminals — display (700/800), body/UI (400/500/600).
// JetBrains Mono: labels, data, terminal, hero line 3.
// Hero headline mixes weight/case/family within those two: Sora 800 caps,
// Sora 500 lowercase accent, JetBrains Mono 700 caps. No italic/serif faces.
import "@fontsource/sora/latin-400.css";
import "@fontsource/sora/latin-500.css";
import "@fontsource/sora/latin-600.css";
import "@fontsource/sora/latin-700.css";
import "@fontsource/sora/latin-800.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
