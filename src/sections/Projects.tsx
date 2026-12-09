import { useState } from "react";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { projects, type Project } from "@/data/content";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BorderBeam } from "@/components/magic/BorderBeam";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectDialog } from "@/components/ProjectDialog";

function TechChips({ tech, limit = 4 }: { tech: string[]; limit?: number }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.slice(0, limit).map((t) => (
        <span
          key={t}
          className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
        >
          {t}
        </span>
      ))}
      {tech.length > limit && (
        <span className="rounded border border-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-500">
          +{tech.length - limit}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);

  return (
    <section id="projects" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Recent <span className="text-accent">builds</span>
            </>
          }
          blurb="Open any card for the full case study — what it does, how it's built, and what's fictional. (Visuals here are designed placeholders; swap in real screenshots as you ship.)"
        />

        {/* Featured — wide, with travelling border beam */}
        <Reveal variant="up">
          <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-ink-900 md:grid md:grid-cols-2">
            <BorderBeam size={140} duration={9} colorFrom="#22d3ee" colorTo="#a78bfa" borderWidth={1} />
            <div className="relative h-64 overflow-hidden md:h-auto md:min-h-[320px]">
              <ProjectVisual accent={featured.accent} slug={featured.id} />
            </div>
            <div className="relative p-7 sm:p-9">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent-soft">
                Featured · {featured.year}
              </span>
              <h3 className="mt-5 font-display text-4xl font-bold uppercase tracking-wide text-slate-50">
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
                  className="group/btn inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-soft"
                >
                  View case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                </button>
                {featured.repoUrl && (
                  <a
                    href={featured.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-accent/60 hover:text-accent-soft"
                  >
                    <GitBranch className="h-4 w-4" aria-hidden="true" /> Source
                  </a>
                )}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Rest — varied offsets so the grid doesn't read as one repeated block */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.07} variant={i % 2 === 0 ? "up" : "left"}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-900 transition-all duration-300 hover:border-accent/50 ${
                  i % 2 === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <div className="relative h-44 overflow-hidden">
                  <ProjectVisual accent={project.accent} slug={project.id} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-slate-50">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-slate-500">{project.year}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-soft">
                    {project.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{project.description}</p>
                  <div className="mt-5">
                    <TechChips tech={project.tech} limit={3} />
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400 transition-colors group-hover:text-accent-soft">
                    Case study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
                {/* Stretched button: whole card opens the dialog, keyboard/screen-reader correct */}
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Open case study: ${project.title}`}
                  className="absolute inset-0 rounded-xl focus-visible:outline-offset-[-2px]"
                />
              </article>
            </Reveal>
          ))}
        </div>
        {/* Spacer compensates the translate-y offset on the last row */}
        <div className="hidden md:block md:h-6" aria-hidden="true" />
      </Container>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
