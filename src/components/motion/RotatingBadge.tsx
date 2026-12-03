"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Anchor } from "lucide-react";
import { cn } from "@/lib/utils";

interface RotatingBadgeProps {
  text: string;
  className?: string;
}

export function RotatingBadge({ text, className }: RotatingBadgeProps) {
  const pathId = useId();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "flex items-center justify-center bg-surface rounded-full border border-ink/15 shadow-md",
        className
      )}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={
          shouldReduceMotion ? undefined : { duration: 22, repeat: Infinity, ease: "linear" }
        }
      >
        <defs>
          <path id={pathId} d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
        </defs>
        <text
          fill="var(--color-ink)"
          fontFamily="var(--font-mono)"
          fontSize="8.2"
          letterSpacing="1.4"
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </motion.svg>
      <Anchor
        className="w-5 h-5 text-coral-accessible absolute"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </div>
  );
}
