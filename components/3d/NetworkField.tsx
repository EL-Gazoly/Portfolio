"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Deterministic PRNG so the network has the same shape on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A slowly turning constellation of nodes joined by faint links — a nod to
 * distributed, real-time systems. Geometry is built once; only the group rotates
 * and the nodes "breathe" via a size uniform.
 */
export function NetworkField({ count = 90, radius = 7, linkDistance = 2.4 }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const { nodes, links } = useMemo(() => {
    const rand = mulberry32(7);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      // Points in a flattened ellipsoid shell around the scene.
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      const r = radius * (0.55 + rand() * 0.45);
      pts.push(
        new THREE.Vector3(
          r * Math.sin(v) * Math.cos(u),
          r * 0.6 * Math.sin(v) * Math.sin(u),
          r * 0.7 * Math.cos(v) - 2,
        ),
      );
    }
    const nodeArr = new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]));
    const linkArr: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < linkDistance) {
          linkArr.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
        }
      }
    }
    return { nodes: nodeArr, links: new Float32Array(linkArr) };
  }, [count, radius, linkDistance]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.03;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.08;
    }
    if (materialRef.current) {
      materialRef.current.size =
        0.09 + Math.sin(state.clock.elapsedTime * 1.6) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[links, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#34d399"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={materialRef}
          color="#6ee7b7"
          size={0.09}
          sizeAttenuation
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
