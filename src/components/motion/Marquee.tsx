"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  direction?: "left" | "right";
  className?: string;
  trackClassName?: string;
}

/**
 * Pure-CSS GPU-composited infinite marquee that pauses on hover and disables
 * motion cleanly when prefers-reduced-motion is active.
 */
export function Marquee({ children, direction = "left", className, trackClassName }: MarqueeProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn("overflow-hidden marquee-pause", className)}>
      <div
        className={cn(
          shouldReduceMotion
            ? "flex flex-wrap justify-center items-center"
            : direction === "left"
              ? "animate-marquee-left items-center"
              : "animate-marquee-right items-center",
          trackClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
