import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";
import { usePalette } from "@/hooks/usePalette";
import { WARP_PALETTES, type PaletteName } from "@/lib/palettes";

/**
 * Full-hero hyperspace warp.
 *
 * Genuine tunnel maths, not scattered dashes: every star lives on one disc
 * plane, spawns near the vanishing point, and accelerates outward
 * exponentially (dr/dt ∝ r) so streak length and brightness grow with
 * distance — the classic jump-to-lightspeed look. Scroll velocity feeds
 * the same acceleration: flick toward the next section and the warp jumps.
 * Rendered as tapered 1px line segments with additive blending (dark) so
 * tails fade instead of ending hard.
 */

const STAR_COUNT = 300;
const MAX_RADIUS = 9.5;

interface WarpStar {
  angle: number;
  radius: number;
  accel: number; // personal exponential growth rate
  z: number;
  tint: THREE.Color;
}

function spawnStar(theme: "dark" | "light", paletteName: PaletteName): WarpStar {
  const palette = WARP_PALETTES[paletteName][theme];
  return {
    angle: Math.random() * Math.PI * 2,
    // Log-uniform radius: steady flow through the tunnel mouth.
    radius: 0.2 * Math.pow(45, Math.random()),
    accel: 0.35 + Math.random() * 0.4,
    z: -1.6 - Math.random() * 1.8,
    tint: new THREE.Color(palette[Math.floor(Math.random() * palette.length)]),
  };
}

function WarpField() {
  const reduceMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const { palette } = usePalette();
  const isDark = theme === "dark";
  const scrollVelRef = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  const stars = useMemo<WarpStar[]>(
    () => Array.from({ length: STAR_COUNT }, () => spawnStar(theme, palette)),
    // Re-tint on theme/palette change; initial spawn uses the mount values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, palette],
  );

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(STAR_COUNT * 2 * 3);
    const colors = new Float32Array(STAR_COUNT * 2 * 3);
    const posAttr = new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage);
    const colAttr = new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("color", colAttr);
    return geo;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  // Track scroll velocity: flicking to the next section should feel like a jump.
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      const vel = Math.abs(window.scrollY - lastY) / dt; // px per ms
      scrollVelRef.current = scrollVelRef.current * 0.6 + vel * 0.4;
      lastY = window.scrollY;
      lastT = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tmpColor = useMemo(() => new THREE.Color(), []);

  function writeStar(i: number) {
    const star = stars[i];
    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const colAttr = geometry.getAttribute("color") as THREE.BufferAttribute;
    const positions = posAttr.array as Float32Array;
    const colors = colAttr.array as Float32Array;

    const cos = Math.cos(star.angle);
    const sin = Math.sin(star.angle);
    const length = Math.min(0.1 + star.radius * 0.26, 2.0);
    const headR = star.radius;
    const tailR = Math.max(star.radius - length, 0.02);

    positions[i * 6] = cos * headR;
    positions[i * 6 + 1] = sin * headR;
    positions[i * 6 + 2] = star.z;
    positions[i * 6 + 3] = cos * tailR;
    positions[i * 6 + 4] = sin * tailR;
    positions[i * 6 + 5] = star.z;

    // Brightness grows with distance; tail fades out (additive in dark,
    // blended toward the page colour in light so the fade still reads).
    const bright = 0.2 + Math.min(star.radius / 4, 1) * 0.7;
    tmpColor.copy(star.tint).multiplyScalar(bright);
    colors[i * 6] = tmpColor.r;
    colors[i * 6 + 1] = tmpColor.g;
    colors[i * 6 + 2] = tmpColor.b;
    if (isDark) {
      colors[i * 6 + 3] = tmpColor.r * 0.03;
      colors[i * 6 + 4] = tmpColor.g * 0.03;
      colors[i * 6 + 5] = tmpColor.b * 0.03;
    } else {
      colors[i * 6 + 3] = tmpColor.r * 0.15 + 0.97 * 0.85;
      colors[i * 6 + 4] = tmpColor.g * 0.15 + 0.98 * 0.85;
      colors[i * 6 + 5] = tmpColor.b * 0.15 + 0.99 * 0.85;
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  // Initial layout (also the reduced-motion still frame).
  useEffect(() => {
    stars.forEach((_, i) => writeStar(i));
    invalidate(); // draw the still frame in reduced-motion ("demand") mode
    // writeStar reads theme/dark from closure; stars already respawn per theme.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stars, isDark, invalidate]);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    // Scroll velocity decays back to drift speed; boost up to ~7x on a flick.
    scrollVelRef.current *= Math.exp(-delta * 1.6);
    const boost = 1 + Math.min(scrollVelRef.current / 2.2, 1) * 4.5;
    stars.forEach((star, i) => {
      star.radius *= Math.exp(delta * star.accel * boost);
      if (star.radius > MAX_RADIUS) {
        Object.assign(star, spawnStar(theme, palette));
        star.radius = 0.15 + Math.random() * 0.5;
      }
      writeStar(i);
    });
  });

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={isDark ? 0.7 : 0.55}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

export default function HeroWarp({ className = "" }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Pause rendering entirely while the hero is scrolled past.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <Canvas
        frameloop={reduceMotion || !visible ? "demand" : "always"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.7], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <WarpField />
      </Canvas>
    </div>
  );
}
