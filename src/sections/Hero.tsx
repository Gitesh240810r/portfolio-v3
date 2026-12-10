import { Suspense, lazy, useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

// Hyperspace warp is heavy (~900kB three.js) — load after first paint; the
// dot grid underneath doubles as the loading state.
const HeroWarp = lazy(() => import("@/components/HeroWarp"));

// Each headline line arrives separately (mixed-type poster lines stagger in).
const lineVariant: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Warp layer drifts slightly against the scroll for depth.
  const warpY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-24 pt-28 sm:pt-32"
    >
      {/* Full-hero hyperspace warp, vanishing point behind the headline */}
      <motion.div style={{ y: warpY }} className="absolute inset-0 scale-105" aria-hidden="true">
        {/* Vanishing point: a wide blue wash, a tight core, a hot centre. */}
        <div className="absolute left-1/2 top-1/2 h-[620px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft/10 blur-[130px]" />
        <div className="absolute left-1/2 top-1/2 h-[240px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[70px]" />
        <div className="absolute left-1/2 top-1/2 h-[70px] w-[90px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-[26px]" />
        <Suspense fallback={null}>
          <HeroWarp className="absolute inset-0" />
        </Suspense>
        {/* Jump flash: fires once as the hero arrives. */}
        <div className="warp-flash pointer-events-none absolute inset-0 motion-reduce:hidden" />
      </motion.div>
      {/* Edge vignette, then a softer local fog behind the copy so the radial
          convergence never competes with the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 62% at 50% 50%, transparent 0%, rgb(var(--c-page) / 0.25) 55%, rgb(var(--c-page) / 0.62) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 42% 33% at 50% 48%, rgb(var(--c-page) / 0.7) 0%, rgb(var(--c-page) / 0.28) 60%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-page"
      />

      <Container className="relative flex max-w-5xl flex-col items-center text-center">
        <Reveal variant="fade">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line/10 bg-panel/70 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-mist backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-accent ring-4 ring-accent/20" aria-hidden="true" />
            {site.availability}
          </span>
        </Reveal>

        <motion.h1
          className="mt-8 text-5xl leading-[1.08] text-fg [text-shadow:0_0_34px_rgb(var(--c-page)_/_0.9)] sm:text-6xl lg:text-7xl"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        >
          <motion.span className="block font-orbitron font-extrabold uppercase tracking-[0.03em]" variants={lineVariant}>
            {site.headlineTop}
          </motion.span>
          <motion.span
            className="block font-poppins text-[0.94em] font-medium normal-case tracking-[-0.01em] text-accent-deep dark:text-accent dark:[text-shadow:0_0_28px_rgb(var(--c-accent)_/_0.45)]"
            variants={lineVariant}
          >
            {site.headlineAccent}
          </motion.span>
          <motion.span className="block font-orbitron font-bold text-[0.58em] uppercase tracking-[0.08em] sm:text-[0.7em]" variants={lineVariant}>
            {site.headlineBottom}
          </motion.span>
        </motion.h1>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-mist [text-shadow:0_0_18px_rgb(var(--c-page))]">{site.intro}</p>
        </Reveal>

        <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-onaccent shadow-glow transition-colors hover:bg-accent-deep"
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
            <MapPin className="h-4 w-4 text-accent-soft" aria-hidden="true" /> {site.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent-soft" aria-hidden="true" /> Responds {site.responseTime}
          </span>
        </Reveal>
      </Container>

      {/* Scroll affordance — the hero fills the viewport, so signal there is more. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center sm:flex"
      >
        <span className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          scroll
          <span className="h-8 w-px animate-pulse bg-gradient-to-b from-accent/70 to-transparent" />
        </span>
      </div>
    </section>
  );
}
