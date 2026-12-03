import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "coral" | "coralSoft" | "sand" | "outline";
  className?: string;
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  coral: "bg-coral-accessible text-surface",
  coralSoft: "bg-coral-soft text-ink",
  sand: "bg-surface-sand text-ink",
  outline: "border border-ink/20 bg-surface text-ink",
};

export function Badge({ children, variant = "coralSoft", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block font-mono text-mono-sm uppercase px-4 py-1 rounded-full",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

interface StickerBadgeProps {
  children: ReactNode;
  variant?: "coral" | "coralSoft" | "sand";
  rotation?: "-6" | "-3" | "-2" | "2" | "6";
  className?: string;
}

const rotationClasses: Record<NonNullable<StickerBadgeProps["rotation"]>, string> = {
  "-6": "-rotate-6",
  "-3": "-rotate-3",
  "-2": "-rotate-2",
  "2": "rotate-2",
  "6": "rotate-6",
};

export function StickerBadge({
  children,
  variant = "coralSoft",
  rotation = "-3",
  className,
}: StickerBadgeProps) {
  return (
    <Badge variant={variant} className={cn("shadow-md", rotationClasses[rotation], className)}>
      {children}
    </Badge>
  );
}
