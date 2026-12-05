"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Every Framer animation on the site respects the OS "reduce motion" setting. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      {children}
    </MotionConfig>
  );
}
