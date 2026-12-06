"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ABOUT_VIEWPORT = { once: false, amount: "some" } as const;

interface ManifestoRevealProps {
  children: ReactNode;
  className?: string;
}

export function ManifestoReveal({ children, className }: ManifestoRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 38, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={ABOUT_VIEWPORT}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ManifestoEmphasisProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ManifestoEmphasis({ children, delay = 0.2, className }: ManifestoEmphasisProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      initial={{ opacity: 0.35, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={ABOUT_VIEWPORT}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

interface ManifestoUnderlineProps {
  children: ReactNode;
  className?: string;
}

export function ManifestoUnderline({ children, className }: ManifestoUnderlineProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <span
        className={`underline decoration-coral-on-navy underline-offset-4 md:underline-offset-8 ${className ?? ""}`}
      >
        {children}
      </span>
    );
  }

  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={ABOUT_VIEWPORT}
        transition={{ duration: 0.65, delay: 0.36, ease: EDITORIAL_EASE }}
        className="block h-[3px] md:h-[4px] w-full bg-coral-on-navy origin-left -mt-0.5 md:mt-0.5 rounded-full"
      />
    </span>
  );
}

interface ManifestoStickerProps {
  children: ReactNode;
  direction?: "top-left" | "bottom-right";
  delay?: number;
  className?: string;
}

export function ManifestoSticker({
  children,
  direction = "top-left",
  delay = 0.14,
  className,
}: ManifestoStickerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const fromTop = direction === "top-left";

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.6,
        y: fromTop ? -20 : 20,
        rotate: fromTop ? -14 : 14,
      }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      whileHover={{
        scale: 1.07,
        rotate: fromTop ? 3 : -3,
        transition: { type: "spring", stiffness: 280, damping: 18 },
      }}
      viewport={ABOUT_VIEWPORT}
      transition={{ type: "spring", stiffness: 230, damping: 16, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ManifestoStarDoodleProps {
  className?: string;
}

export function ManifestoStarDoodle({ className }: ManifestoStarDoodleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M21 3L25 16L38 21L25 26L21 39L17 26L4 21L17 16L21 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={ABOUT_VIEWPORT}
      animate={{ rotate: [0, 12, 0, -10, 0] }}
      transition={{
        opacity: { duration: 0.5, delay: 0.2 },
        scale: { type: "spring", stiffness: 240, damping: 16, delay: 0.2 },
        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
      className={className}
    >
      <motion.path
        d="M21 3L25 16L38 21L25 26L21 39L17 26L4 21L17 16L21 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={ABOUT_VIEWPORT}
        transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
      />
    </motion.svg>
  );
}

interface ManifestoWaveDoodleProps {
  className?: string;
}

export function ManifestoWaveDoodle({ className }: ManifestoWaveDoodleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <svg
        width="56"
        height="24"
        viewBox="0 0 56 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M2 16C10 4 18 4 26 16C34 28 42 4 54 12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      width="56"
      height="24"
      viewBox="0 0 56 24"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      animate={{ y: [0, -4, 0] }}
      viewport={ABOUT_VIEWPORT}
      transition={{
        opacity: { duration: 0.5, delay: 0.25 },
        x: { duration: 0.6, delay: 0.25, ease: EDITORIAL_EASE },
        y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
      }}
      className={className}
    >
      <motion.path
        d="M2 16C10 4 18 4 26 16C34 28 42 4 54 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={ABOUT_VIEWPORT}
        transition={{ duration: 0.9, delay: 0.25, ease: EDITORIAL_EASE }}
      />
    </motion.svg>
  );
}
