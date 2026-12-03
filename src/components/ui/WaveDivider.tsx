import { StickerBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface WaveDividerProps {
  label?: string;
  className?: string;
}

export function WaveDivider({ label, className }: WaveDividerProps) {
  return (
    <div className={cn("my-8 md:my-12 flex items-center justify-center gap-6 relative", className)}>
      <svg
        viewBox="0 0 400 16"
        fill="none"
        className="w-full max-w-md h-4 text-ink/25"
        aria-hidden="true"
      >
        <path
          d="M0 8 Q20 0 40 8 T80 8 T120 8 T160 8 T200 8 T240 8 T280 8 T320 8 T360 8 T400 8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      {label ? (
        <StickerBadge variant="coral" rotation="-3" className="px-6 py-2 shrink-0">
          {label}
        </StickerBadge>
      ) : null}
      <svg
        viewBox="0 0 400 16"
        fill="none"
        className="hidden sm:block w-full max-w-md h-4 text-ink/25"
        aria-hidden="true"
      >
        <path
          d="M0 8 Q20 0 40 8 T80 8 T120 8 T160 8 T200 8 T240 8 T280 8 T320 8 T360 8 T400 8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
