import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "navy" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-coral-accessible hover:bg-coral-hover text-on-primary border border-transparent",
  navy: "bg-primary hover:bg-primary-deep text-surface border border-surface/40",
  ghost: "bg-transparent text-ink hover:text-coral-accessible border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-6 py-2 text-label-md",
  md: "min-h-[44px] px-8 py-4 text-label-lg",
  lg: "min-h-[48px] px-8 py-4 text-label-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  type = "button",
  ...rest
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-1 rounded-full font-label transition-colors duration-180 ease-state-change cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  ...rest
}: BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const isHashOnly = href.startsWith("#");
  const isExternal = href.startsWith("http");

  const classes = cn(
    "inline-flex items-center justify-center gap-1 rounded-full font-label transition-colors duration-180 ease-state-change",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (isHashOnly || isExternal) {
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
