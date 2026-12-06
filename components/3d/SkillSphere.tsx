"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

export interface SkillLabel {
  text: string;
  /** Hex colour per category. */
  color: string;
}

const RADIUS = 2.5;
const CHIP_HEIGHT = 0.36; // world units, chip body only (glow margin excluded)

// Chip geometry in CSS px; the canvas is drawn at TEX_SCALE× for crisp text.
const TEX_SCALE = 3;
const FONT_PX = 30;
const CHIP_H = 52;
const MARGIN = 16; // room for the glow so it isn't clipped
const DOT_R = 5;
const PAD_L = 36; // dot + gap
const PAD_R = 20;
/** Sprite height per chip height: the texture includes the glow margin. */
const TEX_RATIO = (CHIP_H + MARGIN * 2) / CHIP_H;

/**
 * Draws one skill chip: a frosted-glass pill with a category-coloured dot, or
 * (active) a solid pill in the category colour. Drawn once per skill.
 */
function drawChip(text: string, color: string, font: string, active: boolean) {
  const s = TEX_SCALE;
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d")!;
  const fontSpec = `600 ${FONT_PX * s}px ${font}`;
  ctx.font = fontSpec;
  const textW = ctx.measureText(text).width;
  const capH = ctx.measureText("H").actualBoundingBoxAscent;

  const chipW = textW + (PAD_L + PAD_R) * s;
  const chipH = CHIP_H * s;
  const m = MARGIN * s;
  c.width = Math.ceil(chipW + m * 2);
  c.height = Math.ceil(chipH + m * 2);

  const x = m;
  const y = m;
  const r = chipH / 2;
  const cy = y + chipH / 2;

  ctx.font = fontSpec;
  ctx.beginPath();
  ctx.roundRect(x, y, chipW, chipH, r);

  if (active) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 14 * s;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  } else {
    // Frosted glass: a faint top-lit gradient over a dark base.
    const g = ctx.createLinearGradient(0, y, 0, y + chipH);
    g.addColorStop(0, "rgba(22, 48, 39, 0.94)");
    g.addColorStop(1, "rgba(8, 20, 16, 0.94)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 1.5 * s;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.stroke();
    // Thin highlight along the top edge.
    ctx.save();
    ctx.clip();
    const hl = ctx.createLinearGradient(0, y, 0, y + chipH * 0.5);
    hl.addColorStop(0, "rgba(255, 255, 255, 0.10)");
    hl.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = hl;
    ctx.fillRect(x, y, chipW, chipH * 0.5);
    ctx.restore();
  }

  // Category dot.
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + 20 * s, cy, DOT_R * s, 0, Math.PI * 2);
  if (active) {
    ctx.fillStyle = "rgba(4, 19, 13, 0.85)";
  } else {
    ctx.shadowColor = color;
    ctx.shadowBlur = 8 * s;
    ctx.fillStyle = color;
  }
  ctx.fill();
  ctx.restore();

  // Label, optically centred on the cap height.
  ctx.fillStyle = active ? "#04130d" : "#f0fdf4";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(text, x + PAD_L * s, cy + capH / 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: c.width / c.height };
}

function Labels({
  skills,
  font,
  spin,
  animate,
}: {
  skills: SkillLabel[];
  font: string;
  spin: React.MutableRefObject<{ vx: number; vy: number; dragging: boolean }>;
  animate: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const sprites = useRef<(THREE.Sprite | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const world = useMemo(() => new THREE.Vector3(), []);

  const items = useMemo(() => {
    const n = skills.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return skills.map((s, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const idle = drawChip(s.text, s.color, font, false);
      const lit = drawChip(s.text, s.color, font, true);
      return {
        ...s,
        tex: idle.tex,
        texActive: lit.tex,
        aspect: idle.aspect,
        pos: new THREE.Vector3(
          Math.cos(t) * r * RADIUS,
          y * RADIUS,
          Math.sin(t) * r * RADIUS,
        ),
      };
    });
  }, [skills, font]);

  useEffect(
    () => () =>
      items.forEach((it) => {
        it.tex.dispose();
        it.texActive.dispose();
      }),
    [items],
  );

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const s = spin.current;
    if (s.dragging) {
      // Holding still while pressed stops the spin.
      s.vy = THREE.MathUtils.damp(s.vy, 0, 8, delta);
      s.vx = THREE.MathUtils.damp(s.vx, 0, 8, delta);
    } else {
      // Inertia decays toward a gentle idle spin.
      s.vy = THREE.MathUtils.damp(s.vy, animate ? 0.18 : 0, 1.5, delta);
      s.vx = THREE.MathUtils.damp(s.vx, 0, 1.5, delta);
    }
    g.rotation.y += s.vy * delta;
    g.rotation.x = THREE.MathUtils.clamp(
      g.rotation.x + s.vx * delta,
      -0.9,
      0.9,
    );

    sprites.current.forEach((sp, i) => {
      if (!sp) return;
      sp.getWorldPosition(world);
      // Depth cue: labels on the far side fade and shrink.
      const depth = THREE.MathUtils.clamp((world.z / RADIUS + 1) / 2, 0, 1); // 0 back … 1 front
      const isHover = hovered === i;
      const mat = sp.material as THREE.SpriteMaterial;
      const map = isHover ? items[i].texActive : items[i].tex;
      if (mat.map !== map) mat.map = map;
      // Ease the falloff so the back of the globe recedes instead of cluttering the front.
      mat.opacity = THREE.MathUtils.damp(
        mat.opacity,
        isHover ? 1 : 0.08 + Math.pow(depth, 1.6) * 0.92,
        10,
        delta,
      );
      const k =
        (isHover ? 1.35 : 0.68 + depth * 0.38) * CHIP_HEIGHT * TEX_RATIO;
      const cur = sp.scale.y;
      const next = THREE.MathUtils.damp(cur, k, 10, delta);
      sp.scale.set(next * items[i].aspect, next, 1);
      sp.renderOrder = isHover ? 10 : Math.round(depth * 5);
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <sprite
          key={it.text}
          ref={(el) => {
            sprites.current[i] = el;
          }}
          position={it.pos}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setHovered(i);
          }}
          onPointerOut={() => setHovered((h) => (h === i ? null : h))}
        >
          <spriteMaterial
            map={it.tex}
            transparent
            depthWrite={false}
            opacity={0.6}
          />
        </sprite>
      ))}
    </group>
  );
}

/** Wireframe shell + glowing nucleus so the sphere reads as an object, not loose text. */
function Nucleus() {
  const shell = useRef<THREE.LineSegments>(null);
  const geom = useMemo(
    () =>
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(RADIUS * 0.92, 2)),
    [],
  );
  useFrame((_, d) => {
    if (shell.current) shell.current.rotation.y -= d * 0.04;
  });
  return (
    <>
      <lineSegments ref={shell} geometry={geom}>
        <lineBasicMaterial color="#10b981" transparent opacity={0.08} />
      </lineSegments>
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.9} />
      </mesh>
      <mesh scale={1.9}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

export default function SkillSphere({
  skills,
  active,
  reducedMotion,
}: {
  skills: SkillLabel[];
  active: boolean;
  reducedMotion: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const spin = useRef({ vx: 0, vy: 0.18, dragging: false });
  const [font, setFont] = useState<string | null>(null);

  // Draw chips only once the heading font (Sora) is loaded, or the canvas
  // would bake in the fallback font.
  useEffect(() => {
    let cancelled = false;
    const family =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-sora")
        .trim() || "system-ui";
    const stack = `${family}, ui-sans-serif, system-ui, sans-serif`;
    document.fonts
      .load(`600 30px ${stack}`)
      .catch(() => undefined)
      .then(() => !cancelled && setFont(stack));
    return () => {
      cancelled = true;
    };
  }, []);

  // Drag to spin. Horizontal drags rotate; vertical swipes still scroll the page on touch.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    const down = (e: PointerEvent) => {
      spin.current.dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!spin.current.dragging) return;
      const now = performance.now();
      const dt = Math.max((now - lastT) / 1000, 1 / 120);
      // Rotation tracks the pointer: a full-width drag ≈ half a turn.
      const clamp = THREE.MathUtils.clamp;
      spin.current.vy = clamp(
        (((e.clientX - lastX) / el.clientWidth) * Math.PI) / dt,
        -8,
        8,
      );
      spin.current.vx = clamp(
        (((e.clientY - lastY) / el.clientHeight) * Math.PI * 0.6) / dt,
        -5,
        5,
      );
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
    };
    const up = (e: PointerEvent) => {
      spin.current.dragging = false;
      if (el.hasPointerCapture(e.pointerId))
        el.releasePointerCapture(e.pointerId);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 8.4], fov: 45 }}
        dpr={[1, 1.75]}
        frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      >
        <Nucleus />
        {font && (
          <Labels
            skills={skills}
            font={font}
            spin={spin}
            animate={!reducedMotion}
          />
        )}
      </Canvas>
    </div>
  );
}
