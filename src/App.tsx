import { MotionConfig } from "motion/react";
import { techStrip } from "@/config/site";
import { ThemeProvider } from "@/hooks/useTheme";
import { PaletteProvider } from "@/hooks/usePalette";
import InteractiveBackdrop from "@/components/InteractiveBackdrop";
import DitherField from "@/components/DitherField";
import { Navbar } from "@/components/Navbar";
import { Marquee } from "@/components/magic/Marquee";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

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
      <PaletteProvider>
        {/* Opaque gradient backdrop (no dot/particle layer — it competed
            with content). Content floats above it at z-10. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          style={{
            // Grid, then two static accent blooms. Over them: the ordered-dither
            // field and the pointer-reactive glows.
            backgroundImage:
              "linear-gradient(to right, rgb(var(--c-fill) / 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-fill) / 0.032) 1px, transparent 1px), radial-gradient(900px 520px at 12% -5%, rgb(var(--c-accent-soft) / 0.12), transparent 60%), radial-gradient(820px 500px at 92% 108%, rgb(var(--c-accent-soft) / 0.09), transparent 60%)",
            backgroundSize: "44px 44px, 44px 44px, auto, auto",
          }}
        >
          <DitherField />
          <InteractiveBackdrop className="absolute inset-0" />
        </div>
        <div className="relative z-10">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-onaccent"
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
      </PaletteProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
