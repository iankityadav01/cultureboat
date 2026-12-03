import Image from "next/image";
import { cn } from "@/lib/utils";

export type FrameShape = "arch" | "landscape" | "circle" | "square" | "tall" | "wide";

interface ArchImageProps {
  src: string;
  alt: string;
  shape?: FrameShape;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

const shapeClasses: Record<FrameShape, string> = {
  arch: "aspect-[3/4] rounded-t-full",
  landscape: "aspect-[16/10] rounded-xl",
  wide: "aspect-[16/10] rounded-xl",
  circle: "aspect-square rounded-full",
  square: "aspect-square rounded-xl",
  tall: "aspect-[4/5] rounded-2xl",
};

export function ArchImage({
  src,
  alt,
  shape = "arch",
  sizes,
  priority = false,
  className,
  imageClassName,
}: ArchImageProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-surface-sand",
        shapeClasses[shape],
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
