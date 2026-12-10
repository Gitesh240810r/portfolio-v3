import { Suspense, lazy } from "react";
import { MotionConfig } from "motion/react";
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
    <div className="border-y border-line/10 py-5 opacity-70 sm:py-6" role="region" aria-label="Technologies">
      <Marquee pauseOnHover repeat={3} className="[--duration:48s]">
        {techStrip.map((tech) => (
          <span
            key={tech}
            className="flex items-center gap-[var(--gap)] font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
          >
            {tech}
            <span className="text-accent/60" aria-hidden="true">/</span>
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

        {/* Content above the fixed backdrop (z-0); without this layer the
            body's opaque background paints over the -z-10 canvas. */}
        <div className="relative z-10">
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
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
