import { Suspense, lazy } from "react";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { site, stats } from "@/config/site";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/magic/DotPattern";
import { NumberTicker } from "@/components/magic/NumberTicker";

// 3D is heavy (~600kB three.js) — load it after first paint, panel shows a pattern meanwhile.
const Hero3D = lazy(() => import("@/components/Hero3D"));

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      {/* Backdrop: dot grid fading down + one restrained cyan glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px]">
        <DotPattern className="text-slate-500/25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal variant="fade">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-ink-900 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {site.availability}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 font-display text-6xl font-bold uppercase leading-[0.98] tracking-wide text-slate-50 sm:text-7xl xl:text-8xl">
                {site.headlineTop}{" "}
                <span className="text-accent">{site.headlineAccent}</span>
                <br />
                {site.headlineBottom}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{site.intro}</p>
            </Reveal>

            <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-ink-950 transition-all hover:bg-accent-soft"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-3 font-medium text-slate-100 transition-colors hover:border-accent/60 hover:text-accent-soft"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                {site.email}
              </a>
            </Reveal>

            <Reveal delay={0.32} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" /> {site.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" /> Responds {site.responseTime}
              </span>
            </Reveal>
          </div>

          <Reveal variant="right" delay={0.15} className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden rounded-xl border border-white/10 bg-ink-900 max-lg:aspect-[16/10]">
              <DotPattern width={26} height={26} cr={1.2} className="text-slate-600/40" />
              <span className="absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                SYS.01 — WebGL
              </span>
              <span className="absolute right-4 top-4 z-10 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-accent-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" /> Live
              </span>
              <Suspense
                fallback={
                  <span className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
                    Loading geometry…
                  </span>
                }
              >
                <Hero3D className="absolute inset-0" />
              </Suspense>
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/10 bg-ink-900/85 px-4 py-3 font-mono text-[11px] text-slate-400 backdrop-blur">
                <span>three.js / r3f</span>
                <span className="text-slate-500">drag your cursor — it follows</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 border-y border-white/10 sm:mt-20">
          <dl className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 py-6 text-center sm:py-8">
                <dd className="font-display text-4xl font-bold text-slate-50 sm:text-5xl">
                  {stat.prefix}
                  <NumberTicker value={stat.value} className="text-accent-soft" />
                  {stat.suffix}
                </dd>
                <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
