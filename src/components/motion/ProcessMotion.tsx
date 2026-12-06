"use client";

import { useId, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VOYAGE_VIEWPORT = { once: false, amount: "some" } as const;

interface VoyageHeadingProps {
  children: ReactNode;
  className?: string;
}

export function VoyageHeading({ children, className }: VoyageHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VOYAGE_VIEWPORT}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface VoyageBoatProps {
  stopsLabel: string;
}

export function VoyageBoat({ stopsLabel }: VoyageBoatProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="flex items-center gap-2 text-coral-on-navy" aria-hidden="true">
        <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="w-9 md:w-12">
          <path
            d="M4 16L13 22H35L44 16H4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M24 16V3L34 16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M24 3L14 16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <span className="hidden md:inline font-mono text-mono-sm uppercase text-on-navy-muted">
          {stopsLabel}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VOYAGE_VIEWPORT}
      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
      className="flex items-center gap-2 text-coral-on-navy"
      aria-hidden="true"
    >
      <motion.svg
        width="48"
        height="24"
        viewBox="0 0 48 24"
        fill="none"
        className="w-9 md:w-12"
        animate={{ y: [0, -5, 0], rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M4 16L13 22H35L44 16H4Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M24 16V3L34 16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M24 3L14 16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </motion.svg>
      <span className="hidden md:inline font-mono text-mono-sm uppercase text-on-navy-muted">
        {stopsLabel}
      </span>
    </motion.div>
  );
}

const WAYPOINT_NODES = [
  { cx: 40, cy: 46, delay: 0.12 },
  { cx: 420, cy: 50, delay: 0.36 },
  { cx: 800, cy: 50, delay: 0.6 },
  { cx: 1160, cy: 54, delay: 0.84 },
] as const;

export function VoyageChartPath() {
  const clipId = useId();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <svg
        viewBox="0 0 1200 100"
        fill="none"
        className="hidden lg:block w-full h-24 text-coral-on-navy mb-4"
        aria-hidden="true"
      >
        <path
          d="M20 50 C 180 10, 280 90, 420 50 C 560 10, 660 90, 800 50 C 940 10, 1040 90, 1180 50"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        {WAYPOINT_NODES.map((node) => (
          <circle
            key={node.cx}
            cx={node.cx}
            cy={node.cy}
            r="7"
            fill="var(--color-coral)"
            stroke="var(--color-surface)"
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1200 100"
      fill="none"
      className="hidden lg:block w-full h-24 text-coral-on-navy mb-4"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <motion.rect
            x="0"
            y="0"
            height="100"
            initial={{ width: 0 }}
            whileInView={{ width: 1200 }}
            viewport={VOYAGE_VIEWPORT}
            transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
          />
        </clipPath>
      </defs>

      <path
        d="M20 50 C 180 10, 280 90, 420 50 C 560 10, 660 90, 800 50 C 940 10, 1040 90, 1180 50"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        strokeLinecap="round"
        clipPath={`url(#${clipId})`}
      />

      {WAYPOINT_NODES.map((node) => (
        <g key={node.cx}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="12"
            fill="none"
            stroke="var(--color-coral-on-navy)"
            strokeWidth="1.5"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0.6, 0], scale: [0.8, 1.8] }}
            transition={{
              duration: 2.2,
              delay: node.delay + 0.3,
              repeat: Infinity,
              ease: "easeOut",
            }}
            style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
          />
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="7"
            fill="var(--color-coral)"
            stroke="var(--color-surface)"
            strokeWidth="2"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VOYAGE_VIEWPORT}
            transition={{ type: "spring", stiffness: 280, damping: 16, delay: node.delay }}
            style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
          />
        </g>
      ))}
    </svg>
  );
}

export function VoyageMobileLine() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        className="md:hidden absolute left-[5px] top-2 bottom-2 border-l-2 border-dashed border-coral-on-navy"
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.div
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={VOYAGE_VIEWPORT}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className="md:hidden absolute left-[5px] top-2 bottom-2 border-l-2 border-dashed border-coral-on-navy origin-top"
      aria-hidden="true"
    />
  );
}

interface VoyageStepMotionProps {
  children: ReactNode;
  index: number;
  className?: string;
}

export function VoyageStepMotion({ children, index, className }: VoyageStepMotionProps) {
  const shouldReduceMotion = useReducedMotion();
  const delay = 0.14 + index * 0.2;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VOYAGE_VIEWPORT}
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 280, damping: 20 } }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function VoyageMobileDot({ index }: { index: number }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <span
        className="md:hidden w-3 h-3 rounded-full bg-coral-accessible border border-surface absolute -left-[24px] top-1.5"
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VOYAGE_VIEWPORT}
      transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.12 + index * 0.18 }}
      className="md:hidden w-3 h-3 rounded-full bg-coral-accessible border border-surface absolute -left-[24px] top-1.5"
      aria-hidden="true"
    />
  );
}
