import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";
import { usePalette } from "@/hooks/usePalette";
import { WARP_PALETTES, type PaletteName } from "@/lib/palettes";

/**
 * Hero hyperspace jump, in screen space.
 *
 * Stars live on an angle and a radius from the vanishing point and are drawn
 * as streaks along that ray: the tail sits at a fraction of the head radius,
 * so a streak always points straight out from the centre. Motion is radial and
 * proportional to distance, so everything accelerates outward together — the
 * classic jump-to-lightspeed read (streaks lengthen and brighten as they pass).
 *
 * Working in screen space is deliberate: a depth-based fly-through spends most
 * of each star's life off-frame, which makes the field look sparse and small.
 * Here every star is visible from the moment it leaves the centre until it
 * exits the frame. White-hot in dark mode, palette-tinted in light.
 */

const STAR_COUNT = 280;
/** Radius is measured in half-viewport units: 1 = the top/bottom edge. */
const MAX_RADIUS = 1.5;
const BASE_RATE = 0.05; // radial speed at the centre
const RADIAL_ACCEL = 0.55; // speed gained per unit of radius
const MAX_SPEED_FACTOR = 3.4;

interface WarpStar {
  angle: number;
  radius: number;
  speed: number;
  flare: number;
  tint: THREE.Color;
}

function spawnStar(theme: "dark" | "light", paletteName: PaletteName, seeded = false): WarpStar {
  const palette = WARP_PALETTES[paletteName][theme];
  // Mostly white-hot, with the palette's pale tints as accents.
  const pick = Math.random() < 0.7 ? 0 : 1 + Math.floor(Math.random() * (palette.length - 1));
  return {
    angle: Math.random() * Math.PI * 2,
    // Uniform over the disc, so the frame is populated at first paint.
    radius: seeded ? Math.sqrt(Math.random()) * MAX_RADIUS : 0.01 + Math.random() * 0.06,
    speed: 0.6 + Math.random() * 0.9,
    // A little brightness variation keeps the field from looking printed.
    flare: Math.random() < 0.12 ? 1.5 + Math.random() * 0.5 : 0.7 + Math.random() * 0.5,
    tint: new THREE.Color(palette[pick]),
  };
}

function writeStar(
  star: WarpStar,
  index: number,
  positions: Float32Array,
  colors: Float32Array,
  halfW: number,
  halfH: number,
  speedFactor: number,
  isDark: boolean,
): void {
  // Streak = a fraction of the distance to the vanishing point. Near the
  // centre that is short (far perspective); at the edge it is long.
  const tailRatio = Math.max(0.1, 1 - Math.min(0.9, 0.24 + speedFactor * 0.2));
  const tailRadius = star.radius * tailRatio;

  const cos = Math.cos(star.angle);
  const sin = Math.sin(star.angle);
  const offset = index * 6;

  positions[offset] = cos * star.radius * halfW;
  positions[offset + 1] = sin * star.radius * halfH;
  positions[offset + 2] = 0;
  positions[offset + 3] = cos * tailRadius * halfW;
  positions[offset + 4] = sin * tailRadius * halfH;
  positions[offset + 5] = 0;

  // Fade in as a star leaves the centre; brighten and lengthen as it passes.
  // The core stays dim on purpose: the headline sits there.
  const fadeIn = Math.min(1, star.radius / 0.06);
  const head = (0.05 + star.flare * Math.pow(star.radius, 1.3) * 1.15) * fadeIn;

  colors[offset] = star.tint.r * head;
  colors[offset + 1] = star.tint.g * head;
  colors[offset + 2] = star.tint.b * head;

  if (isDark) {
    // Additive blending: keep most of the streak luminous so it reads as a
    // line of light rather than a comet with a dark tail.
    colors[offset + 3] = star.tint.r * head * 0.42;
    colors[offset + 4] = star.tint.g * head * 0.42;
    colors[offset + 5] = star.tint.b * head * 0.42;
  } else {
    // Normal blending on a light page: the tail sits at mid-tone, otherwise
    // the zero-opacity fade would eat the line.
    colors[offset + 3] = star.tint.r * head * 0.5 + 0.48;
    colors[offset + 4] = star.tint.g * head * 0.5 + 0.5;
    colors[offset + 5] = star.tint.b * head * 0.5 + 0.52;
  }
}

function WarpField() {
  const reduceMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const { palette } = usePalette();
  const isDark = theme === "dark";
  const size = useThree((s) => s.size);
  const scrollVelRef = useRef(0);
  // Opening jump: the hero arrives mid-jump and settles.
  const jumpRef = useRef(3.2);
  const invalidate = useThree((s) => s.invalidate);

  const stars = useMemo<WarpStar[]>(
    () => Array.from({ length: STAR_COUNT }, () => spawnStar(theme, palette, true)),
    // Re-tint and re-spawn on theme/palette change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, palette],
  );

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(STAR_COUNT * 2 * 3);
    const colors = new Float32Array(STAR_COUNT * 2 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage));
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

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

  // Still frame for reduced motion and first paint.
  useEffect(() => {
    const halfW = size.width / 2;
    const halfH = size.height / 2;
    const positions = geometry.getAttribute("position").array as Float32Array;
    const colors = geometry.getAttribute("color").array as Float32Array;
    stars.forEach((star, i) => writeStar(star, i, positions, colors, halfW, halfH, 0.5, isDark));
    geometry.getAttribute("position").needsUpdate = true;
    geometry.getAttribute("color").needsUpdate = true;
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stars, size.width, size.height, isDark, geometry, invalidate]);

  useFrame((_, rawDelta) => {
    if (reduceMotion) return;
    const delta = Math.min(rawDelta, 0.05);

    // Scroll flick + opening jump, both decaying back to cruise speed.
    scrollVelRef.current *= Math.exp(-delta * 1.9);
    jumpRef.current *= Math.exp(-delta * 0.95);
    const speedFactor = 1 + jumpRef.current + Math.min(scrollVelRef.current / 1.6, 1) * 2.4;

    const halfW = size.width / 2;
    const halfH = size.height / 2;
    const positions = geometry.getAttribute("position").array as Float32Array;
    const colors = geometry.getAttribute("color").array as Float32Array;

    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      const rate = (BASE_RATE + star.radius * RADIAL_ACCEL) * star.speed;
      star.radius += rate * Math.min(speedFactor, MAX_SPEED_FACTOR) * delta;
      if (star.radius > MAX_RADIUS) {
        Object.assign(star, spawnStar(theme, palette));
      }
      writeStar(star, i, positions, colors, halfW, halfH, speedFactor, isDark);
    }

    geometry.getAttribute("position").needsUpdate = true;
    geometry.getAttribute("color").needsUpdate = true;
  });

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={isDark ? 0.82 : 0.55}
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
        orthographic
        camera={{ position: [0, 0, 10], zoom: 1, near: 0.1, far: 100 }}
        frameloop={reduceMotion || !visible ? "demand" : "always"}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <WarpField />
      </Canvas>
    </div>
  );
}
