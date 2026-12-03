import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  prefix: string;
  accent: string;
  eyebrowClassName?: string;
  headingClassName?: string;
  accentClassName?: string;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  prefix,
  accent,
  eyebrowClassName,
  headingClassName,
  accentClassName,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <span
        className={cn("font-mono text-mono-sm uppercase text-primary block mb-1", eyebrowClassName)}
      >
        {eyebrow}
      </span>
      <h2
        id={id}
        className={cn("font-cover text-cover-lg text-ink text-balance", headingClassName)}
      >
        {prefix} <span className={cn("italic", accentClassName)}>{accent}</span>
      </h2>
    </div>
  );
}
