import { Suspense, lazy } from "react";
import { MotionConfig } from "motion/react";
import { Asterisk } from "lucide-react";
import { techStrip } from "@/config/site";
import { ThemeProvider } from "@/hooks/useTheme";
import { Navbar } from "@/components/Navbar";
import { Marquee } from "@/components/magic/Marquee";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

// Three.js in a lazy chunk: the particle backdrop must not block first paint.
const Background3D = lazy(() => import("@/components/Background3D"));

function TechStrip() {
  return (
    <div className="border-y border-line/10 bg-panel/60 py-3" role="region" aria-label="Technologies">
      <Marquee pauseOnHover repeat={3} className="[--duration:32s]">
        {techStrip.map((tech) => (
          <span
            key={tech}
            className="flex items-center gap-[var(--gap)] font-mono text-sm uppercase tracking-[0.25em] text-muted"
          >
            {tech}
            <Asterisk className="h-4 w-4 text-accent" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Suspense fallback={null}>
          <Background3D />
        </Suspense>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
        >
          Skip to content
        </a>

        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <TechStrip />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </ThemeProvider>
    </MotionConfig>
  );
}
