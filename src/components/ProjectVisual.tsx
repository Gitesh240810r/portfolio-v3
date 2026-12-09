import { DotPattern } from "@/components/magic/DotPattern";
import type { ProjectAccent } from "@/data/content";
import { cn } from "@/lib/cn";

const ACCENTS: Record<ProjectAccent, string> = {
  cyan: "#22d3ee",
  violet: "#a78bfa",
  amber: "#fbbf24",
  emerald: "#34d399",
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
  const color = ACCENTS[accent];
  const bars = [38, 62, 45, 80, 55, 92, 70];

  return (
    <div
      aria-hidden="true"
      className={cn("relative h-full w-full overflow-hidden bg-ink-850", className)}
      style={{
        backgroundImage: `radial-gradient(420px 220px at 20% 0%, ${color}26, transparent 65%), radial-gradient(360px 200px at 90% 100%, ${color}1f, transparent 60%)`,
      }}
    >
      <DotPattern width={20} height={20} cr={1} className="text-slate-500/20" />
      {/* Browser chrome */}
      <div className="relative flex items-center gap-3 border-b border-white/10 bg-ink-900/80 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
        </span>
        <span className="rounded bg-white/5 px-3 py-0.5 font-mono text-[10px] text-slate-400">
          app.{slug}.local
        </span>
      </div>
      {/* Skeleton dashboard */}
      <div className="relative flex gap-4 p-5">
        <div className="hidden w-24 shrink-0 space-y-2.5 sm:block">
          <div className="h-2 w-3/4 rounded-full" style={{ backgroundColor: color }} />
          {[55, 80, 65, 90, 60].map((w, i) => (
            <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="h-3 w-2/5 rounded-full bg-white/20" />
          <div className="mt-2 h-2 w-3/5 rounded-full bg-white/10" />
          <div className="mt-5 flex h-24 items-end gap-2.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t transition-all duration-500 group-hover:opacity-100"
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
              <div key={i} className="rounded-md border border-white/10 bg-white/[0.03] p-2.5">
                <div className="h-2 w-2/3 rounded-full bg-white/15" />
                <div className="mt-2 h-2.5 w-1/2 rounded-full" style={{ backgroundColor: color, opacity: 0.7 }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
