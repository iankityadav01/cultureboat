"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HERO_VIEWPORT = { once: false, amount: "some" } as const;

interface HeroGlideProps {
  children: ReactNode;
  className?: string;
  y?: number;
  initialOpacity?: number;
  delay?: number;
  duration?: number;
}

export function HeroGlide({
  children,
  className,
  y = 32,
  initialOpacity = 0,
  delay = 0,
  duration = 0.7,
}: HeroGlideProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: initialOpacity, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={HERO_VIEWPORT}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroArchFrameProps {
  children: ReactNode;
  className?: string;
}

export function HeroArchFrame({ children, className }: HeroArchFrameProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.3, scale: 0.88, y: 28 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.35, ease: EDITORIAL_EASE } }}
      viewport={HERO_VIEWPORT}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroBadgePopProps {
  children: ReactNode;
  className?: string;
}

export function HeroBadgePop({ children, className }: HeroBadgePopProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.55, rotate: -55 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.08, transition: { type: "spring", stiffness: 260, damping: 16 } }}
      viewport={HERO_VIEWPORT}
      transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.22 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroPolaroidProps {
  children: ReactNode;
  className?: string;
  restRotate: number;
  initialRotate?: number;
  hoverRotate?: number;
  initialX?: number;
  initialY?: number;
  delay?: number;
  interactive?: boolean;
}

export function HeroPolaroid({
  children,
  className,
  restRotate,
  initialRotate,
  hoverRotate,
  initialX = 0,
  initialY = 44,
  delay = 0.08,
  interactive = true,
}: HeroPolaroidProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div style={{ transform: `rotate(${restRotate}deg)` }} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY, rotate: initialRotate ?? restRotate }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: restRotate }}
      viewport={HERO_VIEWPORT}
      whileHover={
        interactive
          ? {
              y: -10,
              scale: 1.04,
              rotate: hoverRotate ?? restRotate * 0.2,
              transition: { type: "spring", stiffness: 260, damping: 18 },
            }
          : undefined
      }
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroTapScaleProps {
  children: ReactNode;
  className?: string;
}

export function HeroTapScale({ children, className }: HeroTapScaleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroScrollCueProps {
  children: ReactNode;
  className?: string;
}

export function HeroScrollCue({ children, className }: HeroScrollCueProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [0, 8, 0], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
