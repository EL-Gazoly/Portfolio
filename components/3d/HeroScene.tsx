"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, Stars } from "@react-three/drei";
import type { RefObject } from "react";
import { EnergyCore } from "./EnergyCore";
import { CodeMatrix } from "./CodeMatrix";
import { FloatingText } from "./FloatingText";
import { ParticleField } from "./ParticleField";
import { NetworkField } from "./NetworkField";
import { OrbitRings } from "./OrbitRings";
import { SceneRig } from "./SceneRig";

/**
 * The hero's WebGL scene. Loaded client-only (see HeroSection) so three.js
 * stays out of the server render and the initial JS bundle.
 *
 * FloatingText suspends while its (self-hosted) font loads. It needs its own
 * <Suspense> boundary: without one, the suspension reaches the Canvas root,
 * the scene is torn down and remounted, and the WebGL context is lost —
 * leaving a blank/white canvas over the hero.
 */
export default function HeroScene({
  reducedMotion,
  active,
  eventSource,
}: {
  reducedMotion: boolean;
  /** False while the hero is scrolled out of view: rendering pauses. */
  active: boolean;
  /** The hero section, so pointer parallax works over the text overlay too. */
  eventSource: RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 75 }}
      dpr={[1, 1.75]}
      // Reduced motion: one still frame. Offscreen: no frames at all.
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      aria-hidden="true"
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#10b981" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#059669" />
      <spotLight
        position={[0, 10, 0]}
        intensity={1}
        angle={0.3}
        penumbra={1}
        color="#34d399"
      />

      <Stars
        radius={400}
        depth={80}
        count={2000}
        factor={8}
        saturation={0}
        fade
        speed={0.5}
      />
      <SceneRig animate={!reducedMotion}>
        <NetworkField />
        <ParticleField />
        <EnergyCore />
        <OrbitRings />
        <CodeMatrix />
        <Suspense fallback={null}>
          <FloatingText />
        </Suspense>
      </SceneRig>

      {/* Reflections for the metallic text, built in code: the old "night"
          preset downloaded an HDR file from a third-party CDN on every load. */}
      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#34d399"
          position={[0, 4, -6]}
          scale={[10, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.5}
          color="#d1fae5"
          position={[-6, 0, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.4}
          color="#10b981"
          position={[5, -2, 4]}
          scale={3}
        />
      </Environment>
    </Canvas>
  );
}
