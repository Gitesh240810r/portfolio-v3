import { useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { projects, type Project } from "@/data/content";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BorderBeam } from "@/components/magic/BorderBeam";
import { ProjectVisual, PROJECT_TEXT_COLORS } from "@/components/ProjectVisual";
import { ProjectDialog } from "@/components/ProjectDialog";
import { TechChips } from "@/components/ui/TechChips";
import { Tilt } from "@/components/ui/Tilt";

const pad = (n: number) => String(n).padStart(2, "0");

// Featured project keeps the illustrated product mock; the rest are
// typographic "specimen sheets" — no repeated skeleton screenshots, and a
// deliberate contrast to the Skills rack and the Services rows.
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line/10 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="04"
          eyebrow="Selected work"
          title={
            <>
              Recent <span className="text-accent-deep dark:text-accent">builds</span>
            </>
          }
          blurb="Open any card to inspect it — what it does, how it's built, and what's fictional. (Visuals here are designed placeholders; swap in real screenshots as you ship.)"
        />

        {/* Featured — wide, with travelling border beam */}
        <Reveal variant="up">
          <article className="group relative overflow-hidden rounded-xl border border-line/10 bg-panel shadow-float-lg md:grid md:grid-cols-2">
            <BorderBeam size={140} duration={9} colorFrom="rgb(var(--c-accent))" colorTo="rgb(var(--c-accent-deep))" borderWidth={1} />
            <div className="relative h-64 overflow-hidden md:h-auto md:min-h-[320px]">
              <ProjectVisual accent={featured.accent} slug={featured.id} />
            </div>
            <div className="relative p-7 sm:p-9">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-muted">P-01</span>
                <span aria-hidden="true" className="h-px w-4 bg-accent/60" />
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-bold text-accent-soft">
                  Featured · {featured.year}
                </span>
              </div>
              <h3 className="mt-5 font-display text-4xl font-bold uppercase tracking-wide text-fg">
                {featured.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
                {featured.tagline}
              </p>
              <p className="mt-4 leading-relaxed text-mist">{featured.description}</p>
              <div className="mt-6">
                <TechChips tech={featured.tech} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(featured)}
                  className="group/btn inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-onaccent shadow-glow transition-colors hover:bg-accent-deep"
                >
                  Inspect
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                </button>
                {featured.repoUrl && (
                  <a
                    href={featured.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-line/15 px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent-soft"
                  >
                    <GitBranch className="h-4 w-4" aria-hidden="true" /> Source
                  </a>
                )}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Rest — typographic specimen sheets, one accent hue per project */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => {
            const color = PROJECT_TEXT_COLORS[project.accent];
            const ordinal = i + 2;
            return (
              <Reveal key={project.id} delay={i * 0.07} variant="up" className="h-full">
                <Tilt className="h-full" max={3}>
                  <article
                    className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line/10 bg-panel p-6 transition-colors duration-300 hover:border-[color:var(--pa)]"
                    style={{ "--pa": color } as CSSProperties}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5"
                      style={{ backgroundImage: `linear-gradient(90deg, ${color}, transparent 75%)` }}
                    />
                    <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      <span>P-{pad(ordinal)}</span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                        {project.role}
                      </span>
                    </div>

                    <div className="relative mt-8">
                      <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-fg">
                        {project.title}
                      </h3>
                      <p
                        className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em]"
                        style={{ color }}
                      >
                        {project.tagline}
                      </p>
                    </div>

                    <p className="relative mt-4 flex-1 text-sm leading-relaxed text-mist">
                      {project.description}
                    </p>

                    <p className="relative mt-5 font-mono text-[11px] leading-relaxed text-muted">
                      {project.tech.join(" · ")}
                    </p>

                    <div className="relative mt-6 flex items-center justify-between border-t border-line/10 pt-4">
                      <span className="font-mono text-xs text-muted">{project.year}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-fg transition-colors group-hover:text-accent-soft">
                        Inspect
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Stretched button: whole card opens the dialog, keyboard/screen-reader correct */}
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="absolute inset-0 rounded-lg focus-visible:outline-offset-[-2px]"
                    />
                  </article>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </Container>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
