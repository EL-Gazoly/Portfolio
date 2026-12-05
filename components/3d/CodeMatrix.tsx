"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const COLORS = ["#10b981", "#059669", "#34d399"] as const;

/**
 * Ring of small primitives orbiting the hero.
 *
 * Every shape is a single <mesh> with a lowercase geometry element as its child,
 * so the material below is attached to that same mesh. (Previously drei's
 * <Torus>/<Cylinder> were nested inside the <mesh>; those helpers render their
 * own <mesh>, which got three.js' default white MeshBasicMaterial — the white
 * fragments floating in the hero.)
 */
export function CodeMatrix() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.position.y = Math.sin(t) * 0.2;
    }
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.rotation.x = t * (0.5 + i * 0.1);
        mesh.rotation.z = t * (0.3 + i * 0.05);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 12 }, (_, i) => (
        <Float
          key={i}
          speed={1 + i * 0.2}
          rotationIntensity={1}
          floatIntensity={2}
        >
          <mesh
            ref={(el) => {
              meshRefs.current[i] = el;
            }}
            position={[
              Math.cos(i * 0.6) * 5,
              Math.sin(i * 0.6) * 3,
              Math.sin(i * 0.4) * 3,
            ]}
          >
            {i % 4 === 0 && <boxGeometry args={[0.4, 0.4, 0.4]} />}
            {i % 4 === 1 && <torusGeometry args={[0.3, 0.1, 8, 16]} />}
            {i % 4 === 2 && <cylinderGeometry args={[0.2, 0.2, 0.6, 8]} />}
            {i % 4 === 3 && <octahedronGeometry args={[0.3]} />}
            <meshStandardMaterial
              color={COLORS[i % 3]}
              wireframe={i % 5 === 0}
              transparent
              opacity={0.8}
              metalness={0.7}
              roughness={0.3}
              emissive={i % 2 === 0 ? "#10b981" : "#059669"}
              emissiveIntensity={0.1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
