"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const COLORS = ["#10b981", "#059669", "#34d399"] as const;

/** Chevron arm angle, bar size and depth for the </> mark. */
const ARM = 0.7;
const ARM_LEN = 0.28;
const BAR = 0.07;
const DEPTH = 0.09;

/**
 * A "</>" glyph built from five thin boxes, centred on the origin. Built from
 * geometry rather than Text3D so it needs no font and never suspends the
 * canvas.
 */
function CodeMark({ material }: { material: THREE.Material }) {
  const dx = (Math.cos(ARM) * ARM_LEN) / 2;
  const dy = (Math.sin(ARM) * ARM_LEN) / 2;
  const tip = 0.46;
  return (
    <>
      {/* < */}
      <mesh material={material} position={[-tip + dx, dy, 0]} rotation={[0, 0, ARM]}>
        <boxGeometry args={[ARM_LEN, BAR, DEPTH]} />
      </mesh>
      <mesh material={material} position={[-tip + dx, -dy, 0]} rotation={[0, 0, -ARM]}>
        <boxGeometry args={[ARM_LEN, BAR, DEPTH]} />
      </mesh>
      {/* / */}
      <mesh material={material} rotation={[0, 0, -0.38]}>
        <boxGeometry args={[BAR, 0.5, DEPTH]} />
      </mesh>
      {/* > */}
      <mesh material={material} position={[tip - dx, dy, 0]} rotation={[0, 0, -ARM]}>
        <boxGeometry args={[ARM_LEN, BAR, DEPTH]} />
      </mesh>
      <mesh material={material} position={[tip - dx, -dy, 0]} rotation={[0, 0, ARM]}>
        <boxGeometry args={[ARM_LEN, BAR, DEPTH]} />
      </mesh>
    </>
  );
}

const coffeeMaterial = new THREE.MeshStandardMaterial({
  color: "#3b2414",
  roughness: 0.25,
  metalness: 0.1,
  emissive: "#1a0f08",
});

/**
 * A small coffee cup on a saucer, centred on the origin: open tapered walls,
 * a coffee surface just under the rim, a half-ring handle and a flat saucer.
 */
function CoffeeCup({ material }: { material: THREE.Material }) {
  return (
    <>
      {/* walls (open-ended, both sides rendered) */}
      <mesh material={material}>
        <cylinderGeometry args={[0.26, 0.19, 0.4, 24, 1, true]} />
      </mesh>
      {/* base */}
      <mesh material={material} position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.19, 24]} />
      </mesh>
      {/* coffee */}
      <mesh material={coffeeMaterial} position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.245, 24]} />
      </mesh>
      {/* handle */}
      <mesh material={material} position={[0.24, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.1, 0.03, 8, 16, Math.PI]} />
      </mesh>
      {/* saucer */}
      <mesh material={material} position={[0, -0.23, 0]}>
        <cylinderGeometry args={[0.36, 0.3, 0.04, 28]} />
      </mesh>
    </>
  );
}

/**
 * Ring of small primitives orbiting the hero.
 *
 * Every shape is a single <mesh> with a lowercase geometry element as its child,
 * so the material below is attached to that same mesh. (Previously drei's
 * <Torus>/<Cylinder> were nested inside the <mesh>; those helpers render their
 * own <mesh>, which got three.js' default white MeshBasicMaterial — the white
 * fragments floating in the hero.)
 *
 * Every fourth fragment is a "</>" mark instead of a cube, to say "web dev",
 * and the octahedrons are coffee cups. Both sway rather than tumble, so the
 * glyph stays readable and the cup stays upright.
 */
export function CodeMatrix() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Object3D | null)[]>([]);

  const materials = useMemo(
    () =>
      Array.from(
        { length: 12 },
        (_, i) =>
          new THREE.MeshStandardMaterial({
            color: i % 4 === 3 ? "#6ee7b7" : COLORS[i % 3],
            wireframe: i % 5 === 0 && i % 4 !== 0 && i % 4 !== 3,
            transparent: true,
            opacity: i % 4 === 0 || i % 4 === 3 ? 0.95 : 0.8,
            side: i % 4 === 3 ? THREE.DoubleSide : THREE.FrontSide,
            metalness: 0.7,
            roughness: 0.3,
            emissive: i % 2 === 0 ? "#10b981" : "#059669",
            emissiveIntensity: i % 4 === 0 || i % 4 === 3 ? 0.4 : 0.1,
          }),
      ),
    [],
  );
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.position.y = Math.sin(t) * 0.2;
    }
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      if (i % 4 === 0) {
        // Keep the </> facing the viewer: a slow sway instead of a tumble.
        mesh.rotation.y = Math.sin(t * 0.6 + i) * 0.6;
      } else if (i % 4 === 3) {
        // Tipped toward the camera so the coffee shows; turns slowly.
        mesh.rotation.x = 0.45 + Math.sin(t * 0.8 + i) * 0.12;
        mesh.rotation.y = t * 0.4 + i;
      } else {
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
          {(() => {
            const position: [number, number, number] = [
              Math.cos(i * 0.6) * 5,
              Math.sin(i * 0.6) * 3,
              Math.sin(i * 0.4) * 3,
            ];
            const ref = (el: THREE.Object3D | null) => {
              meshRefs.current[i] = el;
            };
            if (i % 4 === 0) {
              return (
                <group ref={ref} position={position} scale={1.4}>
                  <CodeMark material={materials[i]} />
                </group>
              );
            }
            if (i % 4 === 3) {
              return (
                <group ref={ref} position={position} scale={1.3}>
                  <CoffeeCup material={materials[i]} />
                </group>
              );
            }
            return (
              <mesh ref={ref} position={position} material={materials[i]}>
                {i % 4 === 1 && <torusGeometry args={[0.3, 0.1, 8, 16]} />}
                {i % 4 === 2 && <cylinderGeometry args={[0.2, 0.2, 0.6, 8]} />}
              </mesh>
            );
          })()}
        </Float>
      ))}
    </group>
  );
}
