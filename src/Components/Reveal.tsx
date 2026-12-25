"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
export const REVEAL_DURATION = 0.45;
export const REVEAL_Y = 20;
export const REVEAL_VIEWPORT = { once: true, amount: "some" } as const;

export function revealTransition(delay = 0) {
  return {
    duration: REVEAL_DURATION,
    ease: REVEAL_EASE,
    delay,
  };
}

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  y = REVEAL_Y,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={revealTransition(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}
