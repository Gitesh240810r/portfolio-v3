import { Suspense, lazy, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { site, stats } from "@/config/site";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/magic/DotPattern";
import { NumberTicker } from "@/components/magic/NumberTicker";

// Hyperspace warp is heavy (~900kB three.js) — load after first paint; the
// dot grid underneath doubles as the loading state.
const HeroWarp = lazy(() => import("@/components/HeroWarp"));

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Warp layer drifts slightly against the scroll for depth.
  const warpY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      {/* Full-hero hyperspace warp, vanishing point behind the headline */}
      <motion.div style={{ y: warpY }} className="absolute inset-0 scale-105" aria-hidden="true">
        <DotPattern className="text-muted/25 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_42%,black,transparent)]" />
        <Suspense fallback={null}>
          <HeroWarp className="absolute inset-0" />
        </Suspense>
      </motion.div>
      {/* Readability vignette + fade into the page below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 62% 52% at 50% 42%, transparent 0%, rgb(var(--c-page) / 0.55) 52%, rgb(var(--c-page) / 0.9) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-page"
      />

      <Container className="relative flex flex-col items-center text-center">
        <Reveal variant="fade">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line/10 bg-panel/70 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-mist backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-accent ring-4 ring-accent/20" aria-hidden="true" />
            {site.availability}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-8 font-cyber text-5xl font-extrabold uppercase leading-[1.08] tracking-wide text-fg sm:text-7xl lg:text-8xl">
            {site.headlineTop}
            <br />
            <span className="text-accent dark:[text-shadow:0_0_28px_rgba(34,211,238,0.45)]">
              {site.headlineAccent}
            </span>
            <br />
            {site.headlineBottom}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-mist">{site.intro}</p>
        </Reveal>

        <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-accent-soft"
          >
            Start a project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </motion.a>
          <motion.a
            href={`mailto:${site.email}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-2 rounded-md border border-line/15 bg-panel/60 px-6 py-3 font-medium text-fg backdrop-blur transition-colors hover:border-accent/60 hover:text-accent-soft"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
            {site.email}
          </motion.a>
        </Reveal>

        <Reveal delay={0.32} className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" /> {site.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" /> Responds {site.responseTime}
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 w-full border-y border-line/10 sm:mt-20">
          <dl className="grid grid-cols-2 divide-line/10 lg:grid-cols-4 lg:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse px-2 py-6 text-center sm:py-8">
                <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </dt>
                <dd className="font-display text-4xl font-bold text-fg sm:text-5xl">
                  <span className="sr-only">
                    {stat.prefix}
                    {stat.value}
                    {stat.suffix}
                  </span>
                  <span aria-hidden="true">
                    {stat.prefix}
                    <NumberTicker value={stat.value} className="text-accent-soft" />
                    {stat.suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
