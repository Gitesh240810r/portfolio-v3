import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Locally installed fonts (no runtime CDN dependency). Latin subsets only —
// the site is English. Novelty faces are confined to the hero poster lines
// and logo; everything else is a clean professional stack.
// Sora: geometric display for headings (squared terminals, modern tech).
// Inter: body/UI workhorse. JetBrains Mono: labels, data, terminal.
// Michroma (hero line 1 only) + Chakra Petch 700 (hero line 3, logo):
// wide/squared tech accents used sparingly so they don't read cheap.
import "@fontsource/sora/latin-600.css";
import "@fontsource/sora/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-400-italic.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource/michroma/latin-400.css";
import "@fontsource/chakra-petch/latin-700.css";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
