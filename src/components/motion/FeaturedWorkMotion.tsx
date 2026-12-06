"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WORK_VIEWPORT = { once: false, amount: "some" } as const;

interface FeaturedWorkHeadingProps {
  children: ReactNode;
  className?: string;
}

export function FeaturedWorkHeading({ children, className }: FeaturedWorkHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={WORK_VIEWPORT}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FeaturedWorkCtaMotionProps {
  children: ReactNode;
  className?: string;
}

export function FeaturedWorkCtaMotion({ children, className }: FeaturedWorkCtaMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 22 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={WORK_VIEWPORT}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{
        opacity: { duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE },
        x: { duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE },
        y: { type: "spring", stiffness: 320, damping: 20 },
        scale: { type: "spring", stiffness: 320, damping: 20 },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FeaturedWorkCardMotionProps {
  children: ReactNode;
  shape: "arch" | "landscape" | "circle";
  className?: string;
}

const shapeEntryConfig: Record<
  "arch" | "landscape" | "circle",
  { y: number; scale: number; rotate: number; delay: number }
> = {
  arch: { y: 48, scale: 0.94, rotate: 0, delay: 0.06 },
  landscape: { y: 60, scale: 0.92, rotate: 0, delay: 0.18 },
  circle: { y: 44, scale: 0.86, rotate: -10, delay: 0.3 },
};

export function FeaturedWorkCardMotion({
  children,
  shape,
  className,
}: FeaturedWorkCardMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const config = shapeEntryConfig[shape];

  return (
    <motion.div
      initial={{ opacity: 0, y: config.y, scale: config.scale, rotate: config.rotate }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={WORK_VIEWPORT}
      whileHover={{
        y: -10,
        scale: 1.02,
        transition: { type: "spring", stiffness: 260, damping: 18 },
      }}
      transition={{ duration: 0.72, delay: config.delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FeaturedWorkRuleProps {
  delay?: number;
  className?: string;
}

export function FeaturedWorkRule({ delay = 0.2, className }: FeaturedWorkRuleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden="true" className={`h-px w-full bg-ink/20 ${className ?? ""}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={WORK_VIEWPORT}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={`h-px w-full bg-ink/20 origin-left ${className ?? ""}`}
    />
  );
}
