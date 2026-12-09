import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RevealVariant = "fade" | "up" | "left" | "right";

const offsets: Record<RevealVariant, { x?: number; y?: number }> = {
  fade: {},
  up: { y: 28 },
  left: { x: -28 },
  right: { x: 28 },
};

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

/** The one scroll-reveal system. MotionConfig reducedMotion="user" calms it automatically. */
export function Reveal({ children, variant = "up", delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, ...offsets[variant] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
