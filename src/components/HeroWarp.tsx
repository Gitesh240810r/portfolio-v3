import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";
import { usePalette } from "@/hooks/usePalette";
import { WARP_PALETTES } from "@/lib/palettes";

/**
 * Hero hyperspace jump — 3D depth fly-through matching the reference
 * implementation (Portfolio-v2 SceneCanvas). Stars flow toward the camera
 * in a radial tunnel; streaks are world-space line segments from head to
 * tail. Camera is fixed (no banking) to avoid the whirlpool read.
 */
const STAR_COUNT = 720;
const Z_FAR = -65;
const Z_NEAR = 8;
const CAMERA_Z = 10;
const BASE_SPEED = 14.5;
const STREAK_LENGTH = 1.1;
const DUST_COUNT = 180;

interface WarpStar {
  x: number;
  y: number;
  z: number;
  speed: number;
}

function spawnStar(): WarpStar {
  // Radial tunnel distribution keeping direct center calm & legible
  const angle = Math.random() * Math.PI * 2;
  const radius = 2.0 + Math.pow(Math.random(), 0.72) * 19.5;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius * 0.72, // slight vertical squash like v2
    z: Z_FAR + Math.random() * (Z_NEAR - Z_FAR),
    speed: 0.65 + Math.random() * 0.85,
  };
}

function WarpField() {
  const reduceMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const { palette } = usePalette();
  const isDark = theme === "dark";
  const { invalidate } = useThree();

  const scrollVelRef = useRef(0);
  const hoverBoostRef = useRef(false);
  const hoverColorRef = useRef<number | null>(null);
  const stars = useMemo<WarpStar[]>(() => Array.from({ length: STAR_COUNT }, spawnStar), []);
  const dustPos = useMemo(() => {
    const arr = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 42;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 28;
      arr[i * 3 + 2] = Z_FAR + Math.random() * 60;
    }
    return arr;
  }, []);

  const streakGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(STAR_COUNT * 2 * 3);
    const colors = new Float32Array(STAR_COUNT * 2 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage));
    return geo;
  }, []);

  const dustGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    return geo;
  }, [dustPos]);

  const paletteRef = useMemo(() => {
    const p = WARP_PALETTES[palette][theme];
    return {
      head: new THREE.Color(isDark ? 0xffffff : 0x1e293b),
      tail: new THREE.Color(p[1]), // palette's primary tint
      hoverTail: new THREE.Color(p[2]),
    };
  }, [palette, theme, isDark]);

  useEffect(() => () => { streakGeo.dispose(); dustGeo.dispose(); }, [streakGeo, dustGeo]);

  // Track scroll velocity for warp intensity
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      scrollVelRef.current = Math.min(2.8, scrollVelRef.current + dy * 0.015);
      lastY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pointer hover boost (palette accent color) — reserved for future hover zones
  useEffect(() => {
    const onPointer = () => {};
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  // Still frame for reduced motion and first paint
  useEffect(() => {
    if (!reduceMotion) return;
    const positions = streakGeo.getAttribute("position").array as Float32Array;
    const colors = streakGeo.getAttribute("color").array as Float32Array;
    const head = paletteRef.head;
    const tail = paletteRef.tail;

    stars.forEach((star, i) => {
      const zHead = star.z;
      const zTail = zHead - STREAK_LENGTH * star.speed;
      const idx = i * 6;
      positions[idx] = star.x;
      positions[idx + 1] = star.y;
      positions[idx + 2] = zHead;
      positions[idx + 3] = star.x;
      positions[idx + 4] = star.y;
      positions[idx + 5] = zTail;

      const depthAlpha = Math.min(1, Math.max(0.08, (zHead - Z_FAR) / 28));
      const fadeTail = tail.clone().multiplyScalar(depthAlpha * 0.65);

      colors[idx] = head.r * depthAlpha;
      colors[idx + 1] = head.g * depthAlpha;
      colors[idx + 2] = head.b * depthAlpha;
      colors[idx + 3] = fadeTail.r;
      colors[idx + 4] = fadeTail.g;
      colors[idx + 5] = fadeTail.b;
    });
    streakGeo.getAttribute("position").needsUpdate = true;
    streakGeo.getAttribute("color").needsUpdate = true;
    invalidate();
  }, [reduceMotion, stars, streakGeo, paletteRef, invalidate]);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    const dt = Math.min(delta, 0.05);

    scrollVelRef.current = Math.max(0, scrollVelRef.current - dt * 2.4);
    const warpIntensity = 1.0 + scrollVelRef.current * 1.9;
    const baseSpeed = BASE_SPEED * warpIntensity;
    const streakLen = STREAK_LENGTH * warpIntensity;

    const positions = streakGeo.getAttribute("position").array as Float32Array;
    const colors = streakGeo.getAttribute("color").array as Float32Array;
    const head = paletteRef.head;
    const tail = hoverBoostRef.current && hoverColorRef.current !== null
      ? new THREE.Color(hoverColorRef.current)
      : paletteRef.tail;

    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      star.z += baseSpeed * star.speed * dt;
      if (star.z > Z_NEAR) {
        star.z = Z_FAR + Math.random() * 6;
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.0 + Math.pow(Math.random(), 0.72) * 19.5;
        star.x = Math.cos(angle) * radius;
        star.y = Math.sin(angle) * radius * 0.72;
      }

      const zHead = star.z;
      const zTail = zHead - streakLen * star.speed;
      const idx = i * 6;
      positions[idx] = star.x;
      positions[idx + 1] = star.y;
      positions[idx + 2] = zHead;
      positions[idx + 3] = star.x;
      positions[idx + 4] = star.y;
      positions[idx + 5] = zTail;

      const depthAlpha = Math.min(1, Math.max(0.08, (zHead - Z_FAR) / 28));
      const fadeTail = tail.clone().multiplyScalar(depthAlpha * 0.65);

      colors[idx] = head.r * depthAlpha;
      colors[idx + 1] = head.g * depthAlpha;
      colors[idx + 2] = head.b * depthAlpha;
      colors[idx + 3] = fadeTail.r;
      colors[idx + 4] = fadeTail.g;
      colors[idx + 5] = fadeTail.b;
    }

    streakGeo.getAttribute("position").needsUpdate = true;
    streakGeo.getAttribute("color").needsUpdate = true;

    // Subtle dust rotation for depth parallax
    dustGeo.getAttribute("position").needsUpdate = false;
  });

  return (
    <>
      <lineSegments geometry={streakGeo} frustumCulled={false}>
        <lineBasicMaterial vertexColors transparent opacity={isDark ? 0.78 : 0.42} depthWrite={false} />
      </lineSegments>
      <points geometry={dustGeo}>
        <pointsMaterial
          size={0.08}
          color={paletteRef.tail}
          transparent
          opacity={isDark ? 0.4 : 0.25}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function HeroWarp({ className = "" }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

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
        camera={{ position: [0, 0, CAMERA_Z], fov: 62, near: 0.1, far: 120 }}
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
