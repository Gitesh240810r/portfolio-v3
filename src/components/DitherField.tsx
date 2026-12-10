import { useEffect, useRef } from "react";
import { usePalette } from "@/hooks/usePalette";
import { useTheme } from "@/hooks/useTheme";

/**
 * Ordered-dither bloom for the page backdrop.
 *
 * Two soft accent glows are rendered as an 8×8 Bayer-dithered field: ink
 * coverage follows the falloff, so the gradient breaks into a stipple that
 * thins out with distance. Drawn once per resize/palette change into a
 * viewport-sized canvas — no animation loop, no WebGL context, nothing to
 * repaint while scrolling.
 */

// Standard 8×8 Bayer threshold matrix (0-63).
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
];

/** Reads a space-separated `rgb()` custom property as [r, g, b]. */
function readToken(name: string): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const [r, g, b] = raw.split(/\s+/).map(Number);
  return [r || 0, g || 0, b || 0];
}

function drawField(canvas: HTMLCanvasElement, tokenName: string): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (width === 0 || height === 0) return;

  // Cap the raster at ~2.8M pixels (4K screens draw at half resolution and
  // let CSS stretch it) — the stipple is texture, not detail.
  const scale = width * height > 2_800_000 ? 0.5 : 1;
  const pixelsX = Math.round(width * scale);
  const pixelsY = Math.round(height * scale);

  canvas.width = pixelsX;
  canvas.height = pixelsY;
  const context = canvas.getContext("2d");
  if (!context) return;

  const [r, g, b] = readToken(tokenName);
  const image = context.createImageData(pixelsX, pixelsY);
  const data = image.data;

  // Falloff ellipses hug the corners: lower-left (primary) and upper-right (echo).
  const glows = [
    { x: pixelsX * 0.12, y: pixelsY * 1.06, rx: pixelsX * 0.46, ry: pixelsY * 0.52, ink: 0.55 },
    { x: pixelsX * 0.95, y: pixelsY * -0.06, rx: pixelsX * 0.42, ry: pixelsY * 0.46, ink: 0.36 },
  ];

  for (let y = 0; y < pixelsY; y++) {
    // 2×2 px cells: the pattern reads as a deliberate halftone instead of
    // screen-noise grain.
    const band = ((y >> 1) & 7) << 3;
    for (let x = 0; x < pixelsX; x++) {
      let coverage = 0;

      for (const glow of glows) {
        const dx = (x - glow.x) / glow.rx;
        const dy = (y - glow.y) / glow.ry;
        const falloff = 1 - (dx * dx + dy * dy);
        if (falloff > 0) coverage = Math.max(coverage, Math.pow(falloff, 1.8) * glow.ink);
      }

      const threshold = (BAYER[band + ((x >> 1) & 7)] + 0.5) / 64;
      if (coverage > threshold) {
        const index = (y * pixelsX + x) << 2;
        data[index] = r;
        data[index + 1] = g;
        data[index + 2] = b;
        data[index + 3] = 255;
      }
    }
  }

  context.putImageData(image, 0, 0);
}

export default function DitherField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const { palette } = usePalette();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const token = theme === "dark" ? "--c-accent" : "--c-accent-deep";
    let frame = 0;

    const render = () => drawField(canvas, token);
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };

    // Palette tokens are applied in the provider's effect — read them next frame.
    schedule();
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
    };
  }, [theme, palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09] dark:opacity-[0.16]"
    />
  );
}
