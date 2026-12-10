import { DotPattern } from "@/components/magic/DotPattern";
import type { ProjectAccent } from "@/data/content";
import { cn } from "@/lib/cn";

export const PROJECT_ACCENT_COLORS: Record<ProjectAccent, string> = {
  cyan: "rgb(var(--c-accent))",
  violet: "#a78bfa",
  amber: "#fbbf24",
  emerald: "#34d399",
};

/** Text-safe variants: darker in light mode, brighter in dark (AA on panel). */
export const PROJECT_TEXT_COLORS: Record<ProjectAccent, string> = {
  cyan: "rgb(var(--c-hue-cyan))",
  violet: "rgb(var(--c-hue-violet))",
  amber: "rgb(var(--c-hue-amber))",
  emerald: "rgb(var(--c-hue-emerald))",
};

/**
 * Abstract product-UI mock (browser chrome + skeleton dashboard).
 * Deliberately not a stock photo — reads as a designed placeholder you
 * can swap for a real screenshot per project.
 */
export function ProjectVisual({
  accent,
  slug,
  className,
}: {
  accent: ProjectAccent;
  slug: string;
  className?: string;
}) {
  const color = PROJECT_ACCENT_COLORS[accent];
  const bars = [38, 62, 45, 80, 55, 92, 70];

  return (
    <div
      aria-hidden="true"
      className={cn("relative h-full w-full overflow-hidden bg-raised", className)}
      style={{
        backgroundImage: `radial-gradient(420px 220px at 20% 0%, color-mix(in srgb, ${color} 15%, transparent), transparent 65%), radial-gradient(360px 200px at 90% 100%, color-mix(in srgb, ${color} 12%, transparent), transparent 60%)`,
      }}
    >
      <DotPattern width={20} height={20} cr={1} className="text-muted/20" />
      {/* Browser chrome */}
      <div className="relative flex items-center gap-3 border-b border-line/10 bg-panel/80 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
        </span>
        <span className="rounded bg-fill/5 px-3 py-0.5 font-mono text-[10px] text-muted">
          app.{slug}.local
        </span>
      </div>
      {/* Skeleton dashboard */}
      <div className="relative flex gap-4 p-5">
        <div className="hidden w-24 shrink-0 space-y-2.5 sm:block">
          <div className="h-2 w-3/4 rounded-full" style={{ backgroundColor: color }} />
          {[55, 80, 65, 90, 60].map((w, i) => (
            <div key={i} className="h-2 rounded-full bg-fill/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="h-3 w-2/5 rounded-full bg-fill/20" />
          <div className="mt-2 h-2 w-3/5 rounded-full bg-fill/10" />
          <div className="mt-5 flex h-16 items-end gap-2.5 sm:h-24">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  height: `${h}%`,
                  backgroundColor: color,
                  opacity: 0.35 + (i / bars.length) * 0.6,
                }}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-line/10 bg-fill/[0.03] p-2.5">
                <div className="h-2 w-2/3 rounded-full bg-fill/15" />
                <div className="mt-2 h-2.5 w-1/2 rounded-full" style={{ backgroundColor: color, opacity: 0.7 }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
