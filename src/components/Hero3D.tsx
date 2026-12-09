import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Geometry() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  // Respect reduced motion: render a still frame instead of rotating.
  const reduceMotion = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useFrame((state, delta) => {
    if (reduceMotion) return;
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.22;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      state.pointer.y * 0.35,
      0.05,
    );
    g.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.12;
    if (ring.current) ring.current.rotation.z -= delta * 0.45;
    if (inner.current) inner.current.rotation.y -= delta * 0.3;
  });

  const orbiters = useMemo(
    () =>
      [0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return { position: [Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0] as const, key: i };
      }),
    [],
  );

  return (
    <group ref={group}>
      {/* Outer wireframe shell */}
      <mesh>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial color="#22d3ee" wireframe transparent opacity={0.55} />
      </mesh>
      {/* Solid core, counter-rotating */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial color="#0c121b" metalness={0.85} roughness={0.3} flatShading />
      </mesh>
      {/* Orbiting nodes */}
      <group ref={ring}>
        {orbiters.map((o) => (
          <mesh key={o.key} position={o.position as unknown as THREE.Vector3}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#7dd3fc" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Hero3D({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[4, 4, 4]} intensity={26} color="#22d3ee" />
        <pointLight position={[-4, -2, 2]} intensity={10} color="#818cf8" />
        <Geometry />
      </Canvas>
    </div>
  );
}
