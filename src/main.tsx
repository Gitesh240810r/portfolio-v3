import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Locally installed (no runtime CDN), latin subsets. Site-wide two families:
// Sora (display 700/800, body 400-600) + JetBrains Mono (400/500/700).
// Hero headline only (user request): Orbitron 800/700 caps lines 1+3,
// Poppins 500 upright lowercase accent line 2. No italic/serif/script faces.
import "@fontsource/sora/latin-400.css";
import "@fontsource/sora/latin-500.css";
import "@fontsource/sora/latin-600.css";
import "@fontsource/sora/latin-700.css";
import "@fontsource/sora/latin-800.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource/orbitron/latin-700.css";
import "@fontsource/orbitron/latin-800.css";
import "@fontsource/poppins/latin-500.css";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
