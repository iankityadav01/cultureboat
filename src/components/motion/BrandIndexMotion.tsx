"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const INDEX_VIEWPORT = { once: false, amount: "some" } as const;

interface BrandIndexHeadingProps {
  children: ReactNode;
  className?: string;
}

export function BrandIndexHeading({ children, className }: BrandIndexHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={INDEX_VIEWPORT}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BrandTileMotionProps {
  children: ReactNode;
  index: number;
  shape?: "arch" | "square" | "tall" | "circle" | "wide";
  className?: string;
}

export function BrandTileMotion({
  children,
  index,
  shape = "square",
  className,
}: BrandTileMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const delay = (index % 6) * 0.08;
  const initialRotate = shape === "circle" ? -6 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94, rotate: initialRotate }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={INDEX_VIEWPORT}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { type: "spring", stiffness: 260, damping: 18 },
      }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BrandRosterItemMotionProps {
  children: ReactNode;
  index: number;
  className?: string;
}

export function BrandRosterItemMotion({ children, index, className }: BrandRosterItemMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={INDEX_VIEWPORT}
      transition={{ duration: 0.45, delay: (index % 6) * 0.04, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BrandButtonMotionProps {
  children: ReactNode;
  className?: string;
}

export function BrandButtonMotion({ children, className }: BrandButtonMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={INDEX_VIEWPORT}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{
        opacity: { duration: 0.5, ease: EDITORIAL_EASE },
        y: { type: "spring", stiffness: 300, damping: 20 },
        scale: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
