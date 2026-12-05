"use client";

import { useRef, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Wraps the hero scene:
 *  - keeps the sphere cluster to the right of the headline (each object
 *    animates itself, so the composition never swings behind the text)
 *  - camera parallax that follows the pointer
 *  - scroll-linked depth: the scene drifts up and recedes as the page scrolls
 *  - smaller, top-right composition on narrow screens so text stays readable
 */
export function SceneRig({
  children,
  animate = true,
}: {
  children: ReactNode;
  animate?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  const target = useRef(new THREE.Vector3());
  const narrow = size.width < 768;

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);

    g.position.x = THREE.MathUtils.damp(g.position.x, narrow ? 0 : 3.4, 6, delta);
    g.position.y = THREE.MathUtils.damp(
      g.position.y,
      scroll * 3 + (narrow ? 1.6 : 0),
      6,
      delta,
    );
    g.position.z = THREE.MathUtils.damp(g.position.z, -scroll * 4, 6, delta);
    const s = narrow ? 0.7 : 1;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x || s, s, 6, delta));

    if (animate) {
      target.current.set(state.pointer.x * 1.2, state.pointer.y * 0.8, 10);
      camera.position.lerp(target.current, 1 - Math.exp(-delta * 2.5));
      camera.lookAt(0, 0, 0);
    }
  });

  return <group ref={group}>{children}</group>;
}
