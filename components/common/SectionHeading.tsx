"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/** Serif-italic accent for a word inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <em className="font-serif text-[1.08em] font-normal italic tracking-normal text-emerald-300">
      {children}
    </em>
  );
}

/**
 * Section heading with its own scroll depth: the eyebrow slides in from the
 * left, the title rises faster than the page, and the intro trails behind.
 */
export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const eyebrowX = useTransform(scrollYProgress, [0, 0.45], [-60, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], [55, -55]);
  const introY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const on = !reduced;

  return (
    <div ref={ref} className={cn("mb-12 md:mb-16 max-w-3xl", className)}>
      <motion.p
        style={on ? { x: eyebrowX } : undefined}
        className="eyebrow mb-4"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        id={id}
        style={on ? { y: titleY } : undefined}
        className="font-heading text-[clamp(2.1rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground text-balance"
      >
        {title}
      </motion.h2>
      {children && (
        <motion.p
          style={on ? { y: introY } : undefined}
          className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed text-pretty"
        >
          {children}
        </motion.p>
      )}
    </div>
  );
}
