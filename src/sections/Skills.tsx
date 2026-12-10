import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Rocket } from "lucide-react";
import { skills, type Skill } from "@/data/content";
import { skillIcons } from "@/components/ui/SkillIcon";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { Tilt } from "@/components/ui/Tilt";

// Varied-but-subtle hover per slot (bento positions differ, so motion differs too).
const slotHover = [
  "hover:-translate-y-1",
  "hover:translate-x-1",
  "hover:scale-[1.015]",
  "hover:translate-x-1",
  "hover:-translate-y-1",
];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = skillIcons[skill.icon];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion() ?? false;
  // Card treatment varies by slot (featured gradient / panel / transparent / raised+watermark)
  // so the bento doesn't read as six clones of one card.
  const isWatermark = !skill.featured && index % 3 === 2;
  const variantCls = skill.featured
    ? "border-accent/30 bg-gradient-to-br from-panel to-accent-deep/10 shadow-float-lg"
    : index % 3 === 1
      ? "bg-panel/50"
      : index % 3 === 2
        ? "bg-raised"
        : "bg-panel";

  return (
    <Tilt className="h-full" max={3}>
    <div
      ref={ref}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-line/10 p-6 shadow-float transition-all duration-300 hover:border-accent/50",
        slotHover[index % slotHover.length],
        variantCls,
      )}
    >
      {isWatermark && (
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rotate-12 text-accent/10"
        />
      )}
      <div className="flex items-start justify-between">
        {!isWatermark && (
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
        <span className="font-mono text-lg font-bold text-accent-soft">
          {skill.level}
          <span className="text-xs text-muted">%</span>
        </span>
      </div>

      <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-fg">
        {skill.name}
      </h3>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{skill.category}</p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{skill.summary}</p>
      {skill.featured && (
        <p className="mt-3 border-t border-line/10 pt-3 text-sm leading-relaxed text-mist">
          {skill.details}
        </p>
      )}

      <div
        className="mt-5 h-1 overflow-hidden rounded-full bg-fill/10"
        role="progressbar"
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent"
          initial={{ width: reduceMotion ? `${skill.level}%` : "0%" }}
          animate={{ width: reduceMotion ? `${skill.level}%` : inView ? `${skill.level}%` : "0%" }}
          transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : 0.15 }}
        />
      </div>
    </div>
    </Tilt>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line/10 bg-panel/40 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="03"
          eyebrow="Skills"
          title={
            <>
              The <span className="text-accent">toolkit</span>
            </>
          }
          blurb="Six tools, used daily. Percentages are honesty-calibrated: 90 means clients have shipped on it, 60 means it's in the portfolio because the work is real."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((skill, i) => (
            <Reveal
              key={skill.id}
              delay={(i % 3) * 0.08}
              variant={i % 2 === 0 ? "up" : "fade"}
              className={skill.featured ? "md:col-span-2" : undefined}
            >
              <SkillCard skill={skill} index={i} />
            </Reveal>
          ))}

          <Reveal delay={0.16} variant="fade">
            <div className="flex h-full flex-col items-start justify-center rounded-xl border border-dashed border-line/15 p-6 transition-colors hover:border-accent/50">
              <Rocket className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-fg">
                Always learning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                AI tools move monthly — I test what actually helps and fold it
                into client work. Next on the bench: Rust + WebAssembly.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
