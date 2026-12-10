import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

/**
 * Pointer-tracked 3D tilt with a specular glare highlight that follows the
 * cursor (the classic premium dev-card effect). Direct DOM writes via CSS
 * custom properties — no re-renders per mousemove. Disabled for
 * reduced-motion visitors; inert on touch (no hover there).
 */
export function Tilt({
  children,
  max = 4,
  className,
}: {
  children: ReactNode;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  // If reduced-motion flips on mid-hover, handlers unregister — reset the
  // imperative transform/glare so the card doesn't stay stuck tilted.
  useEffect(() => {
    const el = ref.current;
    if (reduceMotion && el) {
      el.style.transform = "";
      el.style.setProperty("--go", "0");
    }
  }, [reduceMotion]);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || reduceMotion) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transition = "transform 120ms ease-out";
    el.style.transform = `perspective(900px) rotateX(${(-py * max * 2).toFixed(2)}deg) rotateY(${(px * max * 2).toFixed(2)}deg)`;
    el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--go", "1");
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 350ms ease-out";
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    el.style.setProperty("--go", "0");
  }

  return (
    <div
      ref={ref}
      onMouseMove={reduceMotion ? undefined : onMove}
      onMouseLeave={reduceMotion ? undefined : onLeave}
      className={cn("relative", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
        style={{
          backgroundImage:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--c-terminal-accent) / 0.14), transparent 42%)",
          opacity: "var(--go, 0)",
        }}
      />
    </div>
  );
}
