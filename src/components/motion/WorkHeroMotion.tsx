"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WORK_HERO_VIEWPORT = { once: false, amount: "some" } as const;

interface WorkHeroTextProps {
  children: ReactNode;
  y?: number;
  initialOpacity?: number;
  delay?: number;
  className?: string;
}

export function WorkHeroText({
  children,
  y = 28,
  initialOpacity = 0,
  delay = 0,
  className,
}: WorkHeroTextProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: initialOpacity, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={WORK_HERO_VIEWPORT}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WorkHeroBoat({ children, className }: { children: ReactNode; className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WorkHeroBackCard({ className }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden="true" className={`-rotate-3 ${className ?? ""}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, rotate: -9, scale: 0.94 }}
      whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
      viewport={WORK_HERO_VIEWPORT}
      transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
      className={className}
    />
  );
}

export function WorkHeroLedgerCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 38, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={WORK_HERO_VIEWPORT}
      whileHover={{
        y: -6,
        scale: 1.015,
        transition: { type: "spring", stiffness: 260, damping: 20 },
      }}
      transition={{ duration: 0.75, delay: 0.14, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WorkHeroLedgerRow({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={WORK_HERO_VIEWPORT}
      transition={{ duration: 0.45, delay: 0.22 + index * 0.05, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WorkHeroSticker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, rotate: -14 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={WORK_HERO_VIEWPORT}
      whileHover={{ scale: 1.08, rotate: 3 }}
      transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.36 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WorkHeroBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle masked ledger graph-paper grid */}
      <div
        className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(42, 72, 98, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(42, 72, 98, 0.055) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Warm editorial ambient pastel washes */}
      {shouldReduceMotion ? (
        <>
          <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-coral-soft/75 blur-3xl" />
          <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-sea-mist/70 blur-3xl" />
          <div className="absolute -top-16 right-[4%] h-88 w-88 rounded-full bg-marigold-soft/90 blur-3xl" />
          <div className="absolute -bottom-20 right-[12%] h-72 w-72 rounded-full bg-blush/65 blur-3xl" />
        </>
      ) : (
        <>
          <motion.div
            animate={{ x: [0, 18, 0], y: [0, -14, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-coral-soft/75 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -14, 0], y: [0, 12, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-sea-mist/70 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 16, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-16 right-[4%] h-88 w-88 rounded-full bg-marigold-soft/90 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, 12, 0], y: [0, -10, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-20 right-[12%] h-72 w-72 rounded-full bg-blush/65 blur-3xl"
          />
        </>
      )}

      {/* Oversized signature arch outline behind the ledger spread */}
      {shouldReduceMotion ? (
        <div className="hidden lg:block absolute -top-12 right-[6%] h-[430px] w-[360px] rounded-t-full border border-coral-accessible/15" />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={WORK_HERO_VIEWPORT}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="hidden lg:block absolute -top-12 right-[6%] h-[430px] w-[360px] rounded-t-full border border-coral-accessible/15"
        />
      )}

      {/* Flowing nautical horizon wave near the bottom */}
      <svg
        viewBox="0 0 1200 500"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M-40 430 C 200 370, 420 475, 680 415 C 920 360, 1080 445, 1260 390"
          stroke="rgba(184, 37, 88, 0.14)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <path
          d="M-40 452 C 220 400, 460 490, 720 435 C 940 388, 1090 462, 1260 415"
          stroke="rgba(42, 72, 98, 0.1)"
          strokeWidth="1"
        />
      </svg>

      {/* Rotating subtle dashed compass ring on desktop */}
      {shouldReduceMotion ? (
        <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-24 h-96 w-96 rounded-full border border-dashed border-primary/15" />
      ) : (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-24 h-96 w-96 rounded-full border border-dashed border-primary/15"
        />
      )}

      {/* Subtle 4-point editorial sparkles */}
      <svg
        viewBox="0 0 24 24"
        className="absolute top-8 left-[46%] w-5 h-5 text-coral-accessible/35"
        fill="currentColor"
      >
        <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="hidden md:block absolute bottom-14 left-[42%] w-4 h-4 text-marigold-muted/55"
        fill="currentColor"
      >
        <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="hidden lg:block absolute top-12 right-[3%] w-4 h-4 text-primary/25"
        fill="currentColor"
      >
        <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
      </svg>
    </div>
  );
}
