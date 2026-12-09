import { Terminal } from "lucide-react";
import { principles } from "@/data/content";
import { skillIcons } from "@/components/ui/SkillIcon";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

// Each principle gets a *different* hover behaviour — deliberately not one repeated effect.
const rowHover = [
  "[&_.row-icon]:group-hover:rotate-6 [&_.row-icon]:group-hover:text-accent",
  "[&_.row-num]:group-hover:bg-accent [&_.row-num]:group-hover:text-ink-950",
  "[&_.row-bar]:group-hover:w-full [&_.row-icon]:group-hover:text-accent",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="01"
          eyebrow="About"
          title={
            <>
              Engineer first,
              <br />
              <span className="text-accent">designer</span> second
            </>
          }
          blurb="I'm a software engineering student who takes freelance projects end to end — scoping, building, and handing over code your next developer can actually read."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-4">
            <p className="text-xl font-medium leading-relaxed text-slate-200">
              Good software is mostly discipline: small pieces, honest types,
              and changes you can explain in one sentence.
            </p>
            <p className="mt-5 leading-relaxed text-mist">
              When you hire me you get a working product, a short handover
              note, and code structured so the next person doesn't need to
              archaeology-dig through it.
            </p>
            <a
              href="#skills"
              className="mt-6 inline-block font-mono text-sm text-accent-soft underline-offset-4 hover:underline"
            >
              See the toolkit ↓
            </a>
          </Reveal>

          <div className="lg:col-span-8">
            {principles.map((p, i) => {
              const Icon = skillIcons[p.icon];
              return (
                <Reveal key={p.title} variant="up" delay={i * 0.08}>
                  <article
                    className={cn(
                      "group relative border-t border-white/10 py-8 transition-transform duration-300 last:border-b",
                      rowHover[i % rowHover.length],
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="row-bar absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-500"
                    />
                    <div className="flex items-start gap-5">
                      <span className="row-num mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 font-mono text-xs font-bold text-accent-soft transition-colors duration-300">
                        0{i + 1}
                      </span>
                      <div className="flex-1">
                        <h3 className="flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-wide text-slate-50">
                          <Icon className="row-icon h-5 w-5 text-slate-400 transition-all duration-300" aria-hidden="true" />
                          {p.title}
                        </h3>
                        <p className="mt-2 max-w-xl leading-relaxed text-mist">{p.body}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}

            <Reveal delay={0.15} className="mt-10">
              <div className="flex items-start gap-4 rounded-lg border border-white/10 bg-ink-900 p-5">
                <Terminal className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-mist">
                  <span className="font-mono text-accent-soft">$ whoami</span>
                  <br />
                  Currently studying software engineering and taking on
                  freelance work worldwide. Landing pages, dashboards,
                  APIs, and MVPs — scoped honestly, delivered on time.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
