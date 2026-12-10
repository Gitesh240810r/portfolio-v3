import { useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";

/**
 * Fixed full-viewport backdrop: a particle-wave plane (a grid of points
 * rolling in travelling sine waves, tilted to meet the horizon).
 * Deliberately dim and slow so it never competes with foreground UI.
 * Reduced-motion visitors get one still frame (frameloop="demand",
 * invalidated on mount/theme change).
 */

const COLS = 120;
const ROWS = 64;
const WIDTH = 34; // x: -17..17
const DEPTH = 17; // z: -12..5 (local plane coords, before tilt)

interface WaveData {
  geometry: THREE.BufferGeometry;
  baseX: Float32Array;
  baseZ: Float32Array;
  fades: Float32Array;
}

function waveHeight(x: number, z: number, t: number): number {
  return Math.sin(x * 0.45 + t * 1.1) * 0.22 + Math.cos(z * 0.5 + t * 0.8) * 0.18;
}

function BackdropScene({ isDark, reduceMotion }: { isDark: boolean; reduceMotion: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  const camera = useThree((s) => s.camera);

  const wave = useMemo<WaveData>(() => {
    const count = COLS * ROWS;
    const positions = new Float32Array(count * 3);
    const baseX = new Float32Array(count);
    const baseZ = new Float32Array(count);
    let i = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const x = -WIDTH / 2 + (col / (COLS - 1)) * WIDTH;
        const z = -12 + (row / (ROWS - 1)) * DEPTH;
        baseX[i] = x;
        baseZ[i] = z;
        positions[i * 3] = x;
        positions[i * 3 + 1] = waveHeight(x, z, 0);
        positions[i * 3 + 2] = z;
        i++;
      }
    }
    const geometry = new THREE.BufferGeometry();
    const attr = new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", attr);
    const colors = new Float32Array(count * 3);
    const fades = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const z = baseZ[i];
      fades[i] = Math.max(0, Math.min((z + 12) / 3, (5 - z) / 2.5, 1));
    }
    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage),
    );
    return { geometry, baseX, baseZ, fades };
  }, []);

  useEffect(() => {
    return () => wave.geometry.dispose();
  }, [wave.geometry]);

  // Aim the elevated camera at the plane, tint points per theme (faded at
  // the far/near edges), then draw the still frame for demand frameloop.
  useEffect(() => {
    camera.lookAt(0, 0, -2);
    const colAttr = wave.geometry.getAttribute("color") as THREE.BufferAttribute;
    const arr = colAttr.array as Float32Array;
    const tint = new THREE.Color(isDark ? "#38bdf8" : "#0284c7");
    const bg = new THREE.Color(isDark ? "#000000" : "#f8fafc");
    for (let i = 0; i < wave.fades.length; i++) {
      const f = wave.fades[i];
      arr[i * 3] = bg.r + (tint.r - bg.r) * f;
      arr[i * 3 + 1] = bg.g + (tint.g - bg.g) * f;
      arr[i * 3 + 2] = bg.b + (tint.b - bg.b) * f;
    }
    colAttr.needsUpdate = true;
    invalidate();
  }, [invalidate, isDark, camera, wave]);

  useFrame((state) => {
    if (reduceMotion) return;
    const t = state.clock.elapsedTime;
    const attr = wave.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < wave.baseX.length; i++) {
      arr[i * 3 + 1] = waveHeight(wave.baseX[i], wave.baseZ[i], t);
    }
    attr.needsUpdate = true;
  });

  return (
    <points geometry={wave.geometry} position={[0, -0.6, 0]}>
      <pointsMaterial
        vertexColors
        size={0.05}
        sizeAttenuation
        transparent
        opacity={isDark ? 0.55 : 0.5}
        depthWrite={false}
      />
    </points>
  );
}

export default function Background3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Canvas
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
        frameloop={reduceMotion ? "demand" : "always"}
        camera={{ position: [0, 3.4, 9.5], fov: 55 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <BackdropScene isDark={isDark} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
