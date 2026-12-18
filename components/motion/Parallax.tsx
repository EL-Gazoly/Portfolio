"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/*
 * Scroll-linked motion. Every effect here is decorative and switches off when
 * the OS asks for reduced motion: MotionConfig doesn't cover style-bound
 * motion values, so each component checks useReducedMotion itself.
 *
 * The scroll target is always an untransformed wrapper and the transform goes
 * on a child, so measuring the element never feeds back into its own offset.
 */

/** 0 as the element's top enters the viewport, 1 as its bottom leaves it. */
function useViewportProgress(ref: RefObject<HTMLElement | null>) {
  return useScroll({ target: ref, offset: ["start end", "end start"] })
    .scrollYProgress;
}

/** True at or above a min-width media query (false during SSR). */
function useMinWidth(px: number | undefined) {
  const [matches, setMatches] = useState(px === undefined);
  useEffect(() => {
    if (px === undefined) return;
    const query = window.matchMedia(`(min-width: ${px}px)`);
    setMatches(query.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [px]);
  return matches;
}

/**
 * Moves its children vertically at a different rate from the page.
 * `offset` is the travel in px either side of rest: positive drifts up faster
 * than the page (foreground), negative lags behind it (background).
 */
export function Parallax({
  children,
  className,
  offset = 40,
  minWidth,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
  /** Only apply at or above this viewport width (px). */
  minWidth?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const wide = useMinWidth(minWidth);
  const progress = useViewportProgress(ref);
  const y = useTransform(progress, [0, 1], [offset, -offset]);
  const on = !reduced && wide;

  return (
    <div ref={ref} className={cn("h-full", className)}>
      <motion.div style={on ? { y } : undefined} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * An image that pans inside its (overflow-hidden) frame as it scrolls past,
 * so the frame reads as a window onto something deeper.
 * Fills its nearest positioned ancestor.
 */
export function ParallaxImage({
  src,
  alt = "",
  width,
  height,
  className,
  strength = 10,
}: {
  src: string;
  /** Describe the image; leave empty only for purely decorative ones. */
  alt?: string;
  width: number;
  height: number;
  className?: string;
  /** Travel in % of the image height, either side of rest. */
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const progress = useViewportProgress(ref);
  const y = useTransform(progress, [0, 1], [`-${strength}%`, `${strength}%`]);
  // Overscale just enough that the pan never reveals the frame's edge, and
  // start a little closer so the image settles back as it enters.
  const rest = 1 + (strength * 2 + 2) / 100;
  const scale = useTransform(progress, [0, 0.45], [rest + 0.14, rest]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        style={reduced ? undefined : { y, scale }}
        className="h-full w-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={width}
          height={height}
          className={cn("h-full w-full object-cover", className)}
        />
      </motion.div>
    </div>
  );
}

/** Soft emerald glow that drifts at its own depth behind a section. */
export function ParallaxGlow({
  className,
  offset = -120,
}: {
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const progress = useViewportProgress(ref);
  const y = useTransform(progress, [0, 1], [offset, -offset]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
    >
      <motion.div
        style={reduced ? undefined : { y }}
        className="h-full w-full rounded-full bg-accent/[0.16] blur-[110px]"
      />
    </div>
  );
}

/**
 * Oversized outlined word that slides sideways behind a section heading as
 * the section scrolls through the viewport.
 */
export function BackdropWord({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const progress = useViewportProgress(ref);
  const x = useTransform(progress, [0, 1], ["14%", "-38%"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 select-none overflow-hidden",
        className,
      )}
    >
      <motion.span
        style={reduced ? undefined : { x }}
        className="text-outline block whitespace-nowrap pl-[4vw] font-heading text-[clamp(5.5rem,19vw,17rem)] font-extrabold leading-[0.9] tracking-[-0.05em]"
      >
        {text}
      </motion.span>
    </div>
  );
}

/** Wraps v into [min, max). */
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

const COPIES = 4;

function MarqueeRow({
  items,
  speed,
  outline,
}: {
  items: string[];
  /** % of one copy per second; the sign sets the resting direction. */
  speed: number;
  outline?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref);
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), {
    damping: 50,
    stiffness: 400,
  });
  // Scrolling speeds the band up; scrolling back up reverses it.
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const direction = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced || !inView) return;
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    const step = (speed / COPIES) * (delta / 1000);
    base.set(base.get() + direction.current * step * (1 + Math.abs(b)));
  });

  return (
    <div ref={ref} className="flex overflow-hidden">
      <motion.div style={{ x }} className="flex shrink-0 whitespace-nowrap">
        {Array.from({ length: COPIES }, (_, copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span
                  className={cn(
                    "font-heading text-[clamp(2.25rem,6.5vw,5.25rem)] font-bold leading-[1.1] tracking-[-0.04em]",
                    outline ? "text-outline-strong" : "text-gradient-hero",
                  )}
                >
                  {item}
                </span>
                <span className="mx-[0.6em] text-[clamp(1.1rem,2.6vw,2rem)] text-accent">
                  ✦
                </span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Two counter-scrolling bands of large type whose speed follows the reader's
 * scroll velocity. Decorative: its words repeat content shown elsewhere.
 */
export function VelocityMarquee({
  rows,
  className,
}: {
  rows: [string[], string[]];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative select-none overflow-hidden py-10 md:py-14",
        className,
      )}
    >
      <div className="-rotate-2 space-y-1 md:space-y-2">
        <MarqueeRow items={rows[0]} speed={-6} />
        <MarqueeRow items={rows[1]} speed={6} outline />
      </div>
      {/* Fade the band's ends into the page. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent md:w-40" />
    </div>
  );
}

/**
 * Tips its children back in 3D and lets them settle flat as they scroll up
 * into view, like cards being laid down on a table.
 */
export function ScrollTilt({
  children,
  className,
  angle = 26,
}: {
  children: ReactNode;
  className?: string;
  angle?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Tips back while entering, lies flat while you read it, then leans the
  // other way and shrinks a little as it leaves over the top.
  const stops = [0, 0.3, 0.72, 1];
  const rotateX = useTransform(scrollYProgress, stops, [
    angle,
    0,
    0,
    -angle * 0.6,
  ]);
  const scale = useTransform(scrollYProgress, stops, [0.86, 1, 1, 0.92]);

  return (
    <div ref={ref} className={cn("h-full [perspective:1400px]", className)}>
      <motion.div
        style={
          reduced ? undefined : { rotateX, scale, transformOrigin: "50% 50%" }
        }
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Deterministic pseudo-random in [0, 1), so SSR and the browser agree. */
function seeded(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export type ShapeKind = "ring" | "plus" | "diamond" | "dot";
const KINDS: ShapeKind[] = ["ring", "plus", "diamond", "dot"];

function Shape({
  kind,
  left,
  top,
  size,
  depth,
  spin,
  progress,
}: {
  kind: ShapeKind;
  left: string;
  top: string;
  size: number;
  depth: number;
  spin: number;
  progress: ReturnType<typeof useViewportProgress>;
}) {
  const y = useTransform(progress, [0, 1], [depth, -depth]);
  const rotate = useTransform(progress, [0, 1], [0, spin]);
  const reduced = useReducedMotion();

  const body = {
    ring: "rounded-full border-[1.5px] border-emerald-300/50",
    diamond: "rotate-45 rounded-[3px] border-[1.5px] border-emerald-300/45",
    dot: "rounded-full bg-emerald-300/60 shadow-[0_0_14px_rgba(52,211,153,0.8)]",
    plus: "",
  }[kind];

  return (
    <motion.span
      style={{
        left,
        top,
        width: size,
        height: size,
        ...(reduced ? {} : { y, rotate }),
      }}
      className="absolute"
    >
      {kind === "plus" ? (
        <>
          <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-emerald-300/55" />
          <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-emerald-300/55" />
        </>
      ) : (
        <span className={cn("absolute inset-0", body)} />
      )}
    </motion.span>
  );
}

/**
 * Small outlined shapes scattered along a section's edges, each at its own
 * depth, so scrolling reveals layers moving past one another.
 */
export function ParallaxShapes({
  seed = 1,
  count = 7,
  className,
  kinds = KINDS,
}: {
  seed?: number;
  count?: number;
  className?: string;
  /** Shapes to pick from (the hero leaves out the diamond). */
  kinds?: ShapeKind[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useViewportProgress(ref);
  const shapes = Array.from({ length: count }, (_, i) => {
    const r = (k: number) => seeded(seed * 97 + i * 13 + k);
    // Keep to the outer gutters so shapes never sit under body text.
    const x = i % 2 ? 2 + r(1) * 9 : 89 + r(1) * 8;
    const kind = kinds[Math.floor(r(2) * kinds.length)];
    return {
      kind,
      left: `${x.toFixed(2)}%`,
      top: `${(6 + (i / count) * 84 + r(3) * 6).toFixed(2)}%`,
      // Whole numbers: SSR and the browser serialise long floats differently.
      size: Math.round(kind === "dot" ? 7 + r(4) * 5 : 20 + r(4) * 40),
      depth: Math.round(140 + r(5) * 360),
      spin: Math.round((r(6) > 0.5 ? 1 : -1) * (60 + r(7) * 120)),
    };
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {shapes.map((s, i) => (
        <Shape key={i} {...s} progress={progress} />
      ))}
    </div>
  );
}

/** Pointer position across the window, eased, in [-1, 1] on each axis. */
function usePointer() {
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 0.6 };
  const x = useSpring(px, spring);
  const y = useSpring(py, spring);

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, px, py]);

  return { x, y };
}

/**
 * Shifts its children with the mouse: `depth` is the max travel in px, and a
 * negative depth moves against the cursor. Mouse only; touch stays still.
 */
export function PointerParallax({
  children,
  className,
  depth = 20,
}: {
  children?: ReactNode;
  className?: string;
  depth?: number;
}) {
  const pointer = usePointer();
  const x = useTransform(pointer.x, (v) => v * depth);
  const y = useTransform(pointer.y, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Slides its children in sideways as they scroll up into view and back out
 * as you scroll away: fully scroll-linked, so it reverses with the reader.
 */
export function ScrollSlide({
  children,
  className,
  from = 90,
}: {
  children: ReactNode;
  className?: string;
  /** Start offset in px; negative comes in from the left. */
  from?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 50%"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [from, 0]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [from > 0 ? 2.5 : -2.5, 0],
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { x, rotate }}>
        {children}
      </motion.div>
    </div>
  );
}
