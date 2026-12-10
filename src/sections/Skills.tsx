import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Rocket } from "lucide-react";
import { skills, type Skill } from "@/data/content";
import { skillIcons } from "@/components/ui/SkillIcon";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

// Colour per discipline — the rack stays one surface, the rows carry the hue.
const CATEGORY_HUES: Record<string, string> = {
  Frontend: "rgb(var(--c-hue-cyan))",
  Language: "rgb(var(--c-hue-violet))",
  "3D & Motion": "rgb(var(--c-hue-amber))",
  Backend: "rgb(var(--c-hue-emerald))",
};

function hueFor(category: string): string {
  return CATEGORY_HUES[category] ?? "rgb(var(--c-accent))";
}

function SkillRow({ skill }: { skill: Skill }) {
  const Icon = skillIcons[skill.icon];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion() ?? false;
  const hue = hueFor(skill.category);
  const filledSegments = Math.round(skill.level / 10);

  return (
    <div
      ref={ref}
      className="group grid items-center gap-x-6 gap-y-3 px-4 py-5 transition-colors hover:bg-fill/[0.04] sm:px-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto]"
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-transform duration-300 group-hover:-rotate-6"
          style={{ borderColor: `${hue}59`, backgroundColor: `${hue}14`, color: hue }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-wide text-fg">
            {skill.name}
          </h3>
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hue }} aria-hidden="true" />
            {skill.category}
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-sm leading-relaxed text-mist">{skill.summary}</p>
        {skill.featured && (
          <p className="mt-1.5 text-xs leading-relaxed text-muted">{skill.details}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div
          className="flex gap-[3px]"
          role="progressbar"
          aria-valuenow={skill.level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${skill.name} proficiency`}
        >
          {Array.from({ length: 10 }).map((_, segment) => (
            <span
              key={segment}
              className="h-4 w-1.5 rounded-[1px]"
              style={{
                backgroundColor: segment < filledSegments ? hue : "rgb(var(--c-fill) / 0.12)",
                opacity: inView || reduceMotion ? 1 : 0.25,
                transition: reduceMotion ? "none" : "opacity 400ms ease-out",
                transitionDelay: reduceMotion ? "0ms" : `${segment * 45}ms`,
              }}
            />
          ))}
        </div>
        <span className="w-11 text-right font-mono text-sm font-bold" style={{ color: hue }}>
          {skill.level}
          <span className="text-xs text-muted">%</span>
        </span>
      </div>
    </div>
  );
}

// The toolkit reads as one console/rack — a deliberate break from the
// Projects grid, so sections stop sharing the same card language.
export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line/10 bg-panel/40 py-24 sm:py-32">
      <Container wide>
        <SectionHeader
          index="03"
          eyebrow="Skills"
          title={
            <>
              The <span className="text-accent-deep dark:text-accent">toolkit</span>
            </>
          }
          blurb="Six tools, used daily. Percentages are honesty-calibrated: 90 means clients have shipped on it, 60 means it's in the portfolio because the work is real."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="up" className="lg:col-span-3">
            <div className="rounded-lg border border-dashed border-line/15 p-6 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent-soft">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                always learning
              </span>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                AI tools move monthly — I test what actually helps and fold it into
                client work. Architecture, review and testing stay human.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Next on the bench: Rust + WebAssembly.
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line/10 pt-4">
                {["learning", "testing", "shipping"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-line/10 bg-fill/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.08} className="lg:col-span-9">
            <div className="overflow-hidden rounded-xl border border-line/10 bg-panel/60">
              <div className="flex items-center justify-between border-b border-line/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:px-6">
                <span>rack · 06 channels</span>
                <span className="hidden sm:inline">proficiency</span>
              </div>
              <div className="divide-y divide-line/10">
                {skills.map((skill) => (
                  <SkillRow key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
