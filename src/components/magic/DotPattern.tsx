import { useId, type SVGProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Adapted from Magic UI (https://magicui.design) — DotPattern.
 * Shortcut: static SVG <pattern> instead of a motion circle per dot —
 * same visual, ~zero runtime cost, reduced-motion-proof.
 */
interface DotPatternProps extends SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  cx?: number;
  cy?: number;
  cr?: number;
  className?: string;
}

export function DotPattern({
  width = 22,
  height = 22,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  ...props
}: DotPatternProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const patternId = `dots-${id}`;

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full text-slate-400/40", className)}
      {...props}
    >
      <defs>
        <pattern id={patternId} width={width} height={height} patternUnits="userSpaceOnUse">
          <circle cx={cx} cy={cy} r={cr} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
