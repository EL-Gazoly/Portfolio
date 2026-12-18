"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, FileText, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Counter,
  Magnetic,
  ParallaxShapes,
  PointerParallax,
  type ShapeKind,
  WordReveal,
} from "@/components/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { impactStats, profile } from "@/constants";

// three.js only runs in the browser: skip it on the server and keep it out of
// the main bundle. The gradient background shows until it's ready.
const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Deterministic pseudo-random in [0, 1). The background dots must render
 * identically on the server and in the browser — Math.random() here caused the
 * hydration mismatch that made React re-hydrate the hero in a loop.
 */
function seeded(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const DOTS = Array.from({ length: 36 }, (_, i) => ({
  size:
    i % 3 === 0
      ? "w-2 h-2 bg-accent/40"
      : i % 3 === 1
        ? "w-1 h-1 bg-emerald-400/30"
        : "w-1.5 h-1.5 bg-green-300/20",
  left: `${(seeded(i + 1) * 100).toFixed(2)}%`,
  top: `${(seeded(i + 101) * 100).toFixed(2)}%`,
  delay: `${(seeded(i + 201) * 5).toFixed(2)}s`,
  duration: `${(3 + seeded(i + 301) * 4).toFixed(2)}s`,
}));

// Entrance animations are CSS (see .enter-up in globals.css), so the hero is
// painted and animating as soon as the HTML arrives, without waiting for JS.
/** No square outlines in the hero: the 3D scene has its own fragments. */
const HERO_SHAPES: ShapeKind[] = ["ring", "plus", "ring", "dot"];

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * True once the page has finished loading and the browser is idle. The WebGL
 * scene (three.js, ~250 KB) waits for this so it never competes with the
 * first paint, the headline animation, or hydration for network and CPU.
 */
function useIdleAfterLoad() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      // Let the entrance animation play out before the scene starts.
      timer = setTimeout(() => {
        if ("requestIdleCallback" in window) {
          idle = window.requestIdleCallback(() => setReady(true), {
            timeout: 2000,
          });
        } else setReady(true);
      }, 900);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, []);
  return ready;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, { margin: "0px 0px -5% 0px" });
  const sceneReady = useIdleAfterLoad();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  // Depth layers: the scene lags behind, the dots rush ahead, the glow sinks.
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const dotsY = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "70%"]);
  const depth = (y: typeof sceneY) => (reducedMotion ? undefined : { y });

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5 pt-28 pb-16"
    >
      {/* 3D scene — decorative. Pointer events come from the section (eventSource). */}
      <motion.div
        style={depth(sceneY)}
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-[1400ms] ${sceneReady ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      >
        {sceneReady && (
          <HeroScene
            reducedMotion={reducedMotion}
            active={inView}
            eventSource={sectionRef}
          />
        )}
      </motion.div>

      <motion.div
        style={depth(dotsY)}
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
      >
        <PointerParallax depth={28} className="absolute inset-0">
          {DOTS.map((dot, i) => (
            <span
              key={i}
              className={`absolute rounded-full animate-pulse ${dot.size}`}
              style={{
                left: dot.left,
                top: dot.top,
                animationDelay: dot.delay,
                animationDuration: dot.duration,
              }}
            />
          ))}
        </PointerParallax>
        <PointerParallax depth={-18} className="absolute inset-0">
          <ParallaxShapes seed={3} count={6} kinds={HERO_SHAPES} />
        </PointerParallax>
      </motion.div>

      {/* Scrim + glow: keep text readable over the moving scene. */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-background via-background/85 to-background/40 md:via-background/45 md:to-transparent"
        aria-hidden="true"
      />
      <PointerParallax
        depth={60}
        className="pointer-events-none absolute inset-0 z-[2]"
      >
        <motion.div
          style={depth(glowY)}
          className="absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[120px]"
          aria-hidden="true"
        />
      </PointerParallax>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-b from-transparent to-background"
        aria-hidden="true"
      />

      <motion.div
        style={
          reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }
        }
        className="container relative z-10 mx-auto max-w-6xl px-5 md:px-8"
      >
        <div className="max-w-5xl">
          {/* Shown without an entrance so there is content on the first frame. */}
          <p className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-medium text-emerald-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to full-stack &amp; frontend roles
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.location} · Remote
            </span>
          </p>

          <h1
            id="hero-title"
            className="font-heading font-extrabold tracking-[-0.045em] leading-[0.95]"
          >
            <WordReveal
              text="Adham El-Gazoly"
              delay={0.1}
              stagger={0.09}
              className="block text-[clamp(3rem,9vw,6.25rem)] text-gradient-hero"
            />
            <span className="sr-only">, {profile.role}</span>
          </h1>

          <p
            style={delay(0.35)}
            className="enter-up mt-6 max-w-3xl font-heading text-[clamp(1.35rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.02em] text-foreground text-balance"
          >
            Senior full-stack engineer who ships{" "}
            <em className="font-serif text-[1.15em] font-normal italic text-emerald-300">
              fast, scalable
            </em>{" "}
            web apps — from database to pixel.
          </p>

          <p
            style={delay(0.45)}
            className="enter-up mt-5 max-w-2xl text-base md:text-lg text-foreground/80 leading-relaxed text-pretty"
          >
            {profile.yearsExperience} years shipping production web apps end to
            end, as the sole engineer or sole front-end engineer at Turn,
            Corporatica, and Bright Vision Tech.
          </p>

          <p
            style={delay(0.5)}
            className="enter-up mt-4 font-mono text-xs md:text-sm tracking-wide text-emerald-400"
          >
            <span className="sr-only">Core stack: </span>
            TypeScript · Next.js · Node.js · PostgreSQL · Shopify
          </p>

          <div
            style={delay(0.6)}
            className="enter-up mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Magnetic className="w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                className="btn-shine group h-12 w-full px-7 text-base font-semibold bg-accent text-black shadow-[0_10px_30px_-12px_rgba(16,185,129,0.5)] hover:bg-emerald-400 sm:w-auto"
              >
                <a href="#projects">
                  See my work
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full px-7 text-base border-white/15 bg-white/[0.04] backdrop-blur-md hover:bg-white/10 hover:text-foreground hover:border-accent/60 sm:w-auto"
              >
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View CV
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              </Button>
            </Magnetic>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 px-6 text-base text-foreground/80 hover:bg-white/5 hover:text-foreground"
            >
              <a href="#contact">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get in touch
              </a>
            </Button>
          </div>
        </div>

        <dl className="mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md md:grid-cols-4">
          {impactStats.map((stat, i) => (
            <div
              key={stat.label}
              style={delay(0.75 + i * 0.08)}
              className="enter-up flex flex-col-reverse bg-background/75 px-5 py-5"
            >
              <dt className="mt-1.5 text-xs md:text-sm text-muted-foreground leading-snug">
                {stat.label}
              </dt>
              <dd className="font-heading text-3xl md:text-4xl font-semibold tracking-tight text-gradient-accent">
                <Counter value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About"
        style={delay(1.4)}
        className="fade-in absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-full p-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
      >
        Scroll
        <ArrowDown
          className="h-4 w-4 motion-safe:animate-bounce"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
