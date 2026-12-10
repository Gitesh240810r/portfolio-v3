import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Mouse-interactive backdrop: two large blurred accent glows drift toward
 * the cursor at different lags (parallax depth), layered over the static
 * grid/gradient in App. Pure CSS transforms via rAF — no WebGL context,
 * no re-renders. Reduced-motion: completely static.
 */
export default function InteractiveBackdrop({ className = "" }: { className?: string }) {
  const glowA = useRef<HTMLDivElement>(null);
  const glowB = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    let raf = 0;
    const target = { x: 0, y: 0 };
    const posA = { x: 0, y: 0 };
    const posB = { x: 0, y: 0 };

    const onPointer = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    };

    const loop = (now: number) => {
      posA.x += (target.x * 130 - posA.x) * 0.07;
      posA.y += (target.y * 90 - posA.y) * 0.07;
      posB.x += (target.x * -80 - posB.x) * 0.04;
      posB.y += (target.y * -55 - posB.y) * 0.04;
      // Slow idle drift so the backdrop feels alive even without mouse movement.
      const driftX = Math.sin(now * 0.00021) * 18;
      const driftY = Math.cos(now * 0.00017) * 12;
      if (glowA.current) {
        glowA.current.style.transform = `translate(calc(-50% + ${(posA.x + driftX).toFixed(1)}px), calc(-50% + ${(posA.y + driftY).toFixed(1)}px))`;
      }
      if (glowB.current) {
        glowB.current.style.transform = `translate(calc(-50% + ${(posB.x - driftX * 0.6).toFixed(1)}px), calc(-50% + ${(posB.y - driftY * 0.6).toFixed(1)}px))`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduceMotion]);

  return (
    <div aria-hidden="true" className={className}>
      <div
        ref={glowA}
        className="absolute left-[72%] top-[18%] h-[560px] w-[560px] rounded-full bg-accent-soft/9 blur-[110px]"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={glowB}
        className="absolute left-[12%] top-[78%] h-[440px] w-[440px] rounded-full bg-accent-deep/8 blur-[100px]"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </div>
  );
}
