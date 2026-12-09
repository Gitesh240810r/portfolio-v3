import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTheme } from "@/hooks/useTheme";

/**
 * Wireframe globe with a dotted surface and one orbiting satellite —
 * the "remote, worldwide" visual for the Contact section.
 * Reduced-motion: demand frameloop (one still frame, invalidated on theme change).
 */

function GlobeScene() {
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const invalidate = useThree((s) => s.invalidate);

  const points = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * r * 1.16;
      positions[i * 3 + 1] = y * 1.16;
      positions[i * 3 + 2] = Math.sin(theta) * r * 1.16;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useEffect(() => {
    return () => points.dispose();
  }, [points]);

  useEffect(() => {
    invalidate();
  }, [invalidate, isDark]);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    if (group.current) group.current.rotation.y += delta * 0.14;
    if (orbit.current) orbit.current.rotation.y += delta * 0.55;
  });

  const wireColor = isDark ? "#22d3ee" : "#0891b2";
  const dotColor = isDark ? "#7dd3fc" : "#0369a1";

  return (
    <group>
      <group ref={group}>
        {/* Solid core */}
        <mesh>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshBasicMaterial color="#0a0f16" />
        </mesh>
        {/* Wireframe shell */}
        <mesh>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshBasicMaterial color={wireColor} wireframe transparent opacity={isDark ? 0.3 : 0.4} />
        </mesh>
        {/* Dotted surface */}
        <points geometry={points}>
          <pointsMaterial color={dotColor} size={0.045} sizeAttenuation transparent opacity={0.9} />
        </points>
      </group>

      {/* Orbit ring + satellite */}
      <group ref={orbit} rotation={[1.15, 0, 0.25]}>
        <mesh>
          <torusGeometry args={[1.55, 0.012, 8, 96]} />
          <meshBasicMaterial color={wireColor} transparent opacity={0.55} />
        </mesh>
        <mesh position={[1.55, 0, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={dotColor} />
        </mesh>
      </group>
    </group>
  );
}

export default function ContactGlobe({ className = "" }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        frameloop={reduceMotion ? "demand" : "always"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <GlobeScene />
      </Canvas>
    </div>
  );
}
