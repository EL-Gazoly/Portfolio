"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";

const R = 2;
const CAIRO = { lat: 30.04, lon: 31.24 };
// Decorative arc endpoints (remote collaboration) — not client locations.
const ARC_TARGETS = [
  { lat: 40.7, lon: -74.0 },
  { lat: 51.5, lon: -0.1 },
  { lat: 25.2, lon: 55.3 },
  { lat: 37.8, lon: -122.4 },
];

function latLonToVec3(lat: number, lon: number, radius = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function DottedSphere() {
  const positions = useMemo(() => {
    // Fibonacci sphere: evenly spaced dots.
    const n = 2200;
    const arr = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      arr.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3);
    }
    return arr;
  }, []);

  return (
    <>
      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color="#04130e" transparent opacity={0.92} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#10b981"
          size={0.025}
          sizeAttenuation
          transparent
          opacity={0.55}
        />
      </points>
    </>
  );
}

function Marker({ lat, lon }: { lat: number; lon: number }) {
  const pulse = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => latLonToVec3(lat, lon, R * 1.01), [lat, lon]);
  const quat = useMemo(
    () =>
      new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        pos.clone().normalize(),
      ),
    [pos],
  );

  useFrame((state) => {
    if (!pulse.current) return;
    const t = (state.clock.elapsedTime % 2) / 2;
    pulse.current.scale.setScalar(1 + t * 3);
    (pulse.current.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - t);
  });

  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <circleGeometry args={[0.05, 24]} />
        <meshBasicMaterial color="#d1fae5" toneMapped={false} />
      </mesh>
      <mesh ref={pulse}>
        <ringGeometry args={[0.06, 0.08, 32]} />
        <meshBasicMaterial
          color="#34d399"
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function Arcs() {
  const lines = useRef<any[]>([]);
  const start = useMemo(() => latLonToVec3(CAIRO.lat, CAIRO.lon), []);
  const arcs = useMemo(
    () =>
      ARC_TARGETS.map(({ lat, lon }) => {
        const end = latLonToVec3(lat, lon);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        mid.setLength(R + start.distanceTo(end) * 0.45);
        return { end, mid };
      }),
    [start],
  );

  useFrame((_, delta) => {
    lines.current.forEach((line) => {
      if (line?.material) line.material.dashOffset -= delta * 0.6;
    });
  });

  return (
    <>
      {arcs.map(({ end, mid }, i) => (
        <QuadraticBezierLine
          key={i}
          ref={(el) => {
            lines.current[i] = el;
          }}
          start={start}
          end={end}
          mid={mid}
          color="#6ee7b7"
          lineWidth={1.2}
          dashed
          dashScale={6}
          dashSize={0.5}
          gapSize={0.35}
          transparent
          opacity={0.75}
        />
      ))}
      {ARC_TARGETS.map(({ lat, lon }, i) => (
        <mesh key={i} position={latLonToVec3(lat, lon, R * 1.005)}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#6ee7b7" />
        </mesh>
      ))}
    </>
  );
}

function Globe({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  // Start with Cairo turned toward the viewer.
  const initialY = useMemo(() => -THREE.MathUtils.degToRad(CAIRO.lon + 90), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g || !animate) return;
    g.rotation.y += delta * 0.08;
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      0.35 + state.pointer.y * 0.25,
      4,
      delta,
    );
  });

  return (
    <group ref={group} rotation={[0.35, initialY, 0]}>
      <DottedSphere />
      <Marker lat={CAIRO.lat} lon={CAIRO.lon} />
      <Arcs />
    </group>
  );
}

export default function ContactGlobe({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.75]}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      aria-hidden="true"
    >
      <Globe animate={!reducedMotion} />
    </Canvas>
  );
}
