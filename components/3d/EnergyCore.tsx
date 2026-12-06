"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// Ashima Arts 3D simplex noise (MIT) — the standard GLSL snoise.
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmp;     // turbulence: rises as the cursor gets close
uniform float uPulse;   // click shockwave, 1 -> 0
varying float vNoise;
varying vec3 vNormal;
varying vec3 vView;
${NOISE}
void main(){
  float n = snoise(normal * 1.1 + uTime * 0.28);
  float detail = snoise(normal * 2.4 - uTime * 0.4) * 0.15;
  float ripple = sin(n * 6.0 - uTime * 10.0) * uPulse * 0.12;
  float d = (n + detail) * uAmp + ripple + uPulse * 0.18;
  vNoise = n;
  vec3 displaced = position + normal * d;
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform float uPulse;
varying float vNoise;
varying vec3 vNormal;
varying vec3 vView;
void main(){
  float fresnel = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
  vec3 deep = vec3(0.02, 0.22, 0.16);
  vec3 emerald = vec3(0.063, 0.725, 0.506);
  vec3 mint = vec3(0.65, 0.95, 0.82);
  vec3 base = mix(deep, emerald, smoothstep(-0.8, 0.8, vNoise));
  // Thin iridescent bands that drift across the surface (kept in the emerald/teal family).
  float bands = 0.5 + 0.5 * cos(6.2831 * (vNoise * 1.6 + fresnel * 0.8 + uTime * 0.05));
  vec3 iri = mix(vec3(0.1, 0.8, 0.6), vec3(0.2, 0.6, 0.95), bands);
  vec3 col = base + iri * 0.14 * bands + mint * fresnel * 1.25 + uPulse * mint * 0.45;
  gl_FragColor = vec4(col, 0.92 + fresnel * 0.08);
}`;

/** Radial-gradient texture for the additive glow halo (drawn once, no network). */
function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(52,211,153,0.55)");
  g.addColorStop(0.35, "rgba(16,185,129,0.22)");
  g.addColorStop(1, "rgba(16,185,129,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/**
 * The hero centerpiece: a custom-shader "energy core". Simplex-noise vertex
 * displacement, fresnel rim light and iridescent bands; it churns harder as the
 * cursor approaches and fires a shockwave when clicked.
 */
export function EnergyCore({
  position = [3, 0, 0] as [number, number, number],
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Sprite>(null);
  const hover = useRef(0);
  const glow = useMemo(() => makeGlowTexture(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.16 },
      uPulse: { value: 0 },
    }),
    [],
  );
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    uniforms.uTime.value += delta;

    // Distance from the cursor to the core on screen (NDC) drives turbulence.
    m.getWorldPosition(tmp).project(state.camera);
    const dist = Math.hypot(state.pointer.x - tmp.x, state.pointer.y - tmp.y);
    const proximity = THREE.MathUtils.clamp(1 - dist / 0.9, 0, 1);
    const targetAmp = 0.16 + proximity * 0.14 + hover.current * 0.08;
    uniforms.uAmp.value = THREE.MathUtils.damp(
      uniforms.uAmp.value,
      targetAmp,
      4,
      delta,
    );
    uniforms.uPulse.value = THREE.MathUtils.damp(
      uniforms.uPulse.value,
      0,
      2.2,
      delta,
    );

    m.rotation.y += delta * 0.15;
    m.rotation.x += delta * 0.05;
    const s = 1 + uniforms.uPulse.value * 0.12;
    m.scale.setScalar(s);
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.25;
      wire.current.rotation.z += delta * 0.1;
    }
    if (halo.current) {
      const h = 7.5 + proximity * 1.5 + uniforms.uPulse.value * 4;
      halo.current.scale.set(h, h, 1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group position={position}>
        <sprite ref={halo} scale={[7.5, 7.5, 1]}>
          <spriteMaterial
            map={glow}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
        <mesh
          ref={mesh}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            hover.current = 1;
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            hover.current = 0;
            document.body.style.cursor = "";
          }}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            uniforms.uPulse.value = 1;
          }}
        >
          <icosahedronGeometry args={[1.5, 64]} />
          <shaderMaterial
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            transparent
          />
        </mesh>
        <mesh ref={wire} scale={0.62}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial
            color="#a7f3d0"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>
    </Float>
  );
}
