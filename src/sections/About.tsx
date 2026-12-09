import { principles } from "@/data/content";
import { skillIcons } from "@/components/ui/SkillIcon";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Terminal as TerminalWindow } from "@/components/Terminal";
import { cn } from "@/lib/cn";

// Each principle card gets a *different* hover behaviour — deliberately not one repeated effect.
const cardHover = [
  "[&_.row-icon]:group-hover:rotate-6 [&_.row-icon]:group-hover:text-accent",
  "[&_.row-num]:group-hover:bg-accent [&_.row-num]:group-hover:text-slate-950",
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

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-4">
            <p className="text-xl font-medium leading-relaxed text-fg">
              Good software is mostly discipline: small pieces, honest types,
              and changes you can explain in one sentence.
            </p>
            <p className="mt-5 leading-relaxed text-mist">
              When you hire me you get a working product, a short handover
              note, and code structured so the next person doesn't need to
              archaeology-dig through it.
            </p>
            <p className="mt-6 font-mono text-sm text-accent-soft">
              psst — the terminal is live. type{" "}
              <span className="rounded border border-line/15 bg-fill/5 px-1.5 py-0.5 text-accent">help</span>{" "}
              and hit enter.
            </p>
            <a
              href="#skills"
              className="mt-6 inline-block font-mono text-sm text-accent-soft underline-offset-4 hover:underline"
            >
              See the toolkit ↓
            </a>
          </Reveal>

          <Reveal variant="right" delay={0.1} className="lg:col-span-8">
            <TerminalWindow
              interactive
              title="gitesh@portfolio: ~"
              lines={[
                {
                  prompt: "whoami",
                  output: [
                    "gitesh — software engineering student",
                    "freelance web developer · remote worldwide",
                  ],
                },
                {
                  prompt: "cat toolkit.txt",
                  output: [
                    "react · typescript · tailwind · node",
                    "three.js + motion — when they earn their place",
                  ],
                },
                {
                  prompt: "ls ./services",
                  output: ["websites/  dashboards/  apis/  support/"],
                },
                {
                  prompt: "./contact --open",
                  output: ["status: accepting new projects", "response: within 24 hours"],
                },
              ]}
            />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {principles.map((p, i) => {
            const Icon = skillIcons[p.icon];
            return (
              <Reveal key={p.title} variant="up" delay={i * 0.08} className="h-full">
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-xl border border-line/10 bg-panel p-7 transition-all duration-300 hover:border-accent/50",
                    cardHover[i % cardHover.length],
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="row-bar absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-500"
                  />
                  <span className="row-num flex h-9 w-9 items-center justify-center rounded-md border border-line/10 font-mono text-xs font-bold text-accent-soft transition-colors duration-300">
                    0{i + 1}
                  </span>
                  <h3 className="mt-5 flex items-center gap-3 font-display text-xl font-bold uppercase tracking-wide text-fg">
                    <Icon className="row-icon h-5 w-5 text-muted transition-all duration-300" aria-hidden="true" />
                    {p.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-mist">{p.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
