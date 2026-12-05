"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RINGS = [
  { radius: 2.3, tilt: [1.2, 0.2, 0], speed: 0.6, color: "#34d399" },
  { radius: 2.7, tilt: [0.4, 1.1, 0.3], speed: -0.45, color: "#10b981" },
  { radius: 3.1, tilt: [-0.6, 0.5, 1.0], speed: 0.3, color: "#6ee7b7" },
] as const;

/** Thin orbit rings, each with an "electron" travelling along it. */
export function OrbitRings({
  position = [3, 0, 0] as [number, number, number],
}) {
  const electrons = useRef<(THREE.Mesh | null)[]>([]);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    electrons.current.forEach((mesh, i) => {
      if (!mesh) return;
      const { radius, speed } = RINGS[i];
      const a = t * speed + i * 2.1;
      mesh.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    });
    if (groupRef.current) groupRef.current.rotation.z = t * 0.05;
  });

  return (
    <group ref={groupRef} position={position}>
      {RINGS.map((ring, i) => (
        <group
          key={i}
          rotation={ring.tilt as unknown as [number, number, number]}
        >
          <mesh>
            <torusGeometry args={[ring.radius, 0.008, 8, 160]} />
            <meshBasicMaterial color={ring.color} transparent opacity={0.45} />
          </mesh>
          <mesh
            ref={(el) => {
              electrons.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color="#d1fae5" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
