import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  children: ReactNode;
  className?: string;
}

export function Chip({
  selected = false,
  children,
  className,
  type = "button",
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "shrink-0 min-h-[44px] inline-flex items-center justify-center rounded-full border border-coral-accessible px-4 py-1 font-label text-label-md transition-colors duration-180 ease-state-change cursor-pointer",
        selected ? "bg-coral-accessible text-surface" : "text-coral-accessible hover:bg-coral-soft",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
