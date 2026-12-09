import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/hooks/useTheme";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Fixed full-viewport backdrop: a wide particle field, a faint floor grid,
 * and a few tiny wireframe polyhedra far behind the content. Deliberately
 * dim and slow so it never competes with foreground UI. Reduced-motion
 * visitors get no backdrop frame at all (frameloop="never" renders nothing
 * in this R3F version) — the page background shows through, by design.
 */

const BACKDROP_SHAPES: Array<{
  kind: "tetrahedron" | "octahedron";
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
}> = [
  { kind: "tetrahedron", position: [-8, 2.4, -5.5], rotation: [0.4, 0.2, 0], scale: 0.45, color: "#22d3ee" },
  { kind: "octahedron", position: [-4.5, -1.8, -6.5], rotation: [0.2, 0.6, 0.1], scale: 0.35, color: "#a78bfa" },
  { kind: "tetrahedron", position: [0.5, 3, -7], rotation: [0.1, 0.4, 0.3], scale: 0.55, color: "#38bdf8" },
  { kind: "octahedron", position: [4.8, -2.2, -5], rotation: [0.5, 0.1, 0.2], scale: 0.4, color: "#22d3ee" },
  { kind: "tetrahedron", position: [8.2, 1.6, -6], rotation: [0.3, 0.5, 0.4], scale: 0.38, color: "#a78bfa" },
  { kind: "octahedron", position: [11, -0.8, -4.2], rotation: [0.2, 0.3, 0.5], scale: 0.3, color: "#38bdf8" },
  { kind: "octahedron", position: [-11, -1.2, -4.5], rotation: [0.4, 0.2, 0.1], scale: 0.32, color: "#a78bfa" },
];

function BackdropScene({ isDark, reduceMotion }: { isDark: boolean; reduceMotion: boolean }) {
  const pointsRef = useRef<THREE.Group>(null);
  const shapesRef = useRef<THREE.Group>(null);

  const particles = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() * 2 - 1) * 14;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * 7;
      positions[i * 3 + 2] = -6 + Math.random() * 7;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    // Base copy lets useFrame displace a gentle sine wave (Particle Wave-style) without drift.
    return { geometry, base: positions.slice() };
  }, []);

  // R3F does not auto-dispose a geometry passed in as a prop, so dispose it here.
  useEffect(() => {
    return () => {
      particles.geometry.dispose();
    };
  }, [particles]);

  useFrame((state, delta) => {
    if (reduceMotion) return;
    const t = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.012;
      pointsRef.current.rotation.x = Math.sin(t * 0.12) * 0.04;
      // Gentle wave: displace each point's Y by a sine of its X (420 pts — trivial cost).
      const attr = particles.geometry.getAttribute("position") as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < attr.count; i++) {
        arr[i * 3 + 1] = particles.base[i * 3 + 1] + Math.sin(particles.base[i * 3] * 0.45 + t * 0.6) * 0.12;
      }
      attr.needsUpdate = true;
    }
    if (shapesRef.current) {
      shapesRef.current.position.y = Math.sin(t * 0.3) * 0.15;
      shapesRef.current.children.forEach((child, index) => {
        child.rotation.x += delta * (0.08 + index * 0.015);
        child.rotation.y += delta * 0.12;
      });
    }
  });

  return (
    <>
      <group ref={pointsRef}>
        <points geometry={particles.geometry}>
          <pointsMaterial
            size={0.045}
            color={isDark ? "#7dd3fc" : "#0891b2"}
            transparent
            opacity={isDark ? 0.55 : 0.5}
            sizeAttenuation
          />
        </points>
      </group>

      <gridHelper
        args={[36, 36, isDark ? "#164e63" : "#cbd5e1", isDark ? "#1e293b" : "#e2e8f0"]}
        position={[0, -3.2, -3]}
        material-transparent
        material-opacity={0.13}
      />

      <group ref={shapesRef}>
        {BACKDROP_SHAPES.map((shape, i) => (
          <mesh key={i} position={shape.position} rotation={shape.rotation} scale={shape.scale}>
            {shape.kind === "tetrahedron" ? (
              <tetrahedronGeometry args={[1]} />
            ) : (
              <octahedronGeometry args={[1]} />
            )}
            <meshBasicMaterial color={shape.color} wireframe transparent opacity={0.35} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function Background3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const reduceMotion = usePrefersReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Canvas
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 9], fov: 55 }}
        frameloop={reduceMotion ? "never" : "always"}
        style={{ position: "absolute", inset: 0 }}
      >
        <BackdropScene isDark={isDark} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
