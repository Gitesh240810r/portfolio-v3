import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Locally installed fonts (no runtime CDN dependency)
// Orbitron: cyberpunk display for hero/logo (free OFL equivalent of Envato's modern-tech faces).
// Oxanium: squared tech sans for headings. Poppins: body. JetBrains Mono: labels.
// Latin subsets only — the site is English, and this drops the Devanagari /
// Cyrillic / Greek payloads the default entrypoints pull in.
import "@fontsource/orbitron/latin-700.css";
import "@fontsource/oxanium/latin-700.css";
import "@fontsource/michroma/latin-400.css";
import "@fontsource/chakra-petch/latin-700.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-400-italic.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
