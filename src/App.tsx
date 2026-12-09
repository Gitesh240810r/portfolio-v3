import { MotionConfig } from "motion/react";
import { Asterisk } from "lucide-react";
import { techStrip } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { Marquee } from "@/components/magic/Marquee";

function TechStrip() {
  return (
    <div className="border-y border-white/10 bg-ink-900/60 py-3" aria-label="Technologies">
      <Marquee pauseOnHover repeat={3} className="[--duration:32s]">
        {techStrip.map((tech) => (
          <span
            key={tech}
            className="flex items-center gap-[var(--gap)] font-mono text-sm uppercase tracking-[0.25em] text-slate-500"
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
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TechStrip />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
