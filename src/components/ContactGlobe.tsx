import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";
import { usePalette } from "@/hooks/usePalette";
import { GLOBE_COLORS } from "@/lib/palettes";

/**
 * Cobe dotted globe (the component behind 21st's "Globe Pulse" listings):
 * continent dots, location markers with arcs from India, slow auto-rotation
 * plus drag-to-spin. Reduced-motion visitors get one still frame.
 * Square container required — Contact keeps it aspect-square.
 */

const MARKERS = [
  { location: [21.1, 78.5] as [number, number], size: 0.07 }, // India
  { location: [37.8, -122.4] as [number, number], size: 0.045 }, // San Francisco
  { location: [51.5, -0.1] as [number, number], size: 0.045 }, // London
  { location: [35.7, 139.7] as [number, number], size: 0.04 }, // Tokyo
  { location: [-33.9, 151.2] as [number, number], size: 0.035 }, // Sydney
];

const ARCS = [
  { from: [21.1, 78.5] as [number, number], to: [51.5, -0.1] as [number, number] },
  { from: [21.1, 78.5] as [number, number], to: [37.8, -122.4] as [number, number] },
  { from: [21.1, 78.5] as [number, number], to: [35.7, 139.7] as [number, number] },
];

export default function ContactGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const { palette } = usePalette();
  const isDark = theme === "dark";
  const colors = GLOBE_COLORS[palette][isDark ? "dark" : "light"];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 2.0;
    let raf = 0;
    let dragging = false;
    let lastX = 0;

    const globe = createGlobe(canvas, {
      width: 720,
      height: 720,
      phi,
      theta: 0.18,
      mapSamples: 12000,
      mapBrightness: isDark ? 8 : 1.6,
      baseColor: colors.base,
      markerColor: colors.marker,
      glowColor: colors.glow,
      markers: MARKERS,
      arcs: ARCS,
      arcColor: colors.arc,
      arcWidth: 0.5,
      diffuse: isDark ? 2 : 1.8,
      dark: isDark ? 0.2 : 0.15,
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    });

    if (!reduceMotion) {
      const loop = () => {
        if (!dragging) phi += 0.0045;
        globe.update({ phi });
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      phi += (e.clientX - lastX) * 0.005;
      lastX = e.clientX;
      if (reduceMotion) globe.update({ phi });
    };
    const onUp = () => {
      dragging = false;
      canvas.style.cursor = reduceMotion ? "" : "grab";
    };

    if (!reduceMotion) {
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);
    }

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      globe.destroy();
    };
  }, [isDark, reduceMotion, palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        cursor: reduceMotion ? undefined : "grab",
        touchAction: "pan-y",
      }}
    />
  );
}
