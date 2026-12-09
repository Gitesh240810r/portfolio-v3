import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";

/**
 * Full-hero hyperspace warp: star streaks radiating from the vanishing point
 * at screen centre, accelerating outward as they recede. Subtle drift by
 * design — copy sits over it. Instanced boxes keep per-frame cost trivial;
 * reduced-motion visitors get a single still frame of laid-out streaks.
 */

interface WarpStar {
  angle: number;
  radius: number;
  speed: number;
  z: number;
}

function WarpField() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const reduceMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const stars = useMemo<WarpStar[]>(
    () =>
      Array.from({ length: 240 }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: 0.4 + Math.random() * 7,
        speed: 0.3 + Math.random() * 0.55,
        z: -1 - Math.random() * 4.5,
      })),
    [],
  );

  function layout(mesh: THREE.InstancedMesh) {
    stars.forEach((star, i) => {
      const x = Math.cos(star.angle) * star.radius;
      const y = Math.sin(star.angle) * star.radius;
      dummy.position.set(x, y, star.z);
      dummy.lookAt(x + Math.cos(star.angle), y + Math.sin(star.angle), star.z);
      dummy.scale.set(1, 1, 0.12 + star.radius * 0.055);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }

  // Initial layout + per-instance tint (also the reduced-motion still frame).
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    layout(mesh);
    const color = new THREE.Color();
    const palette = isDark
      ? ["#ffffff", "#7dd3fc", "#22d3ee", "#e0f2fe"]
      : ["#0891b2", "#0284c7", "#0ea5e9", "#0369a1"];
    stars.forEach((_, i) => mesh.setColorAt(i, color.set(palette[i % palette.length])));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    // layout is recreated per render; stars/dummy/isDark are the real inputs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dummy, stars, isDark]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh || reduceMotion) return;
    stars.forEach((star, i) => {
      star.radius += delta * star.speed * (0.55 + star.radius * 0.08);
      if (star.radius > 8.5) {
        star.angle = Math.random() * Math.PI * 2;
        star.radius = 0.3 + Math.random() * 0.8;
      }
      const x = Math.cos(star.angle) * star.radius;
      const y = Math.sin(star.angle) * star.radius;
      dummy.position.set(x, y, star.z);
      dummy.lookAt(x + Math.cos(star.angle), y + Math.sin(star.angle), star.z);
      dummy.scale.set(1, 1, 0.12 + star.radius * 0.055);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, stars.length]} frustumCulled={false}>
      <boxGeometry args={[0.025, 0.025, 1]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.75} />
    </instancedMesh>
  );
}

export default function HeroWarp({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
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
