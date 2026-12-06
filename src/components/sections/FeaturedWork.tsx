import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FeaturedWorkCardMotion,
  FeaturedWorkCtaMotion,
  FeaturedWorkHeading,
  FeaturedWorkRule,
} from "@/components/motion/FeaturedWorkMotion";
import { Parallax } from "@/components/motion/Parallax";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredWorkCases, featuredWorkSectionMeta } from "@/data/work";
import { cn } from "@/lib/utils";

const columnClasses: Record<"arch" | "landscape" | "circle", string> = {
  arch: "md:col-span-4",
  landscape: "md:col-span-5 md:mt-16",
  circle: "md:col-span-3 md:mt-6",
};

const parallaxRanges: Record<"arch" | "landscape" | "circle", number> = {
  arch: 14,
  landscape: -12,
  circle: 16,
};

const ruleDelays: Record<"arch" | "landscape" | "circle", number> = {
  arch: 0.22,
  landscape: 0.32,
  circle: 0.42,
};

const imageSizes: Record<"arch" | "landscape" | "circle", string> = {
  arch: "(max-width: 768px) 92vw, 32vw",
  landscape: "(max-width: 768px) 92vw, 40vw",
  circle: "(max-width: 768px) 92vw, 24vw",
};

export function FeaturedWork() {
  return (
    <section
      id="work"
      aria-labelledby="featured-work-heading"
      className="bg-surface-sand py-12 md:py-24 overflow-hidden"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-16">
          <FeaturedWorkHeading>
            <SectionHeading
              id="featured-work-heading"
              eyebrow={featuredWorkSectionMeta.eyebrow}
              prefix={featuredWorkSectionMeta.headingPrefix}
              accent={featuredWorkSectionMeta.headingAccent}
            />
          </FeaturedWorkHeading>

          <FeaturedWorkCtaMotion className="w-fit">
            <Link
              href={featuredWorkSectionMeta.ctaHref}
              className="group inline-flex items-center gap-1 rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-4 min-h-[44px] transition-colors duration-180 ease-state-change w-fit"
            >
              <span className="font-label text-label-lg">{featuredWorkSectionMeta.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-180 ease-state-change group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </FeaturedWorkCtaMotion>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {featuredWorkCases.map((item) => (
            <div key={item.id} className={columnClasses[item.shape]}>
              <Parallax range={parallaxRanges[item.shape]}>
                <FeaturedWorkCardMotion shape={item.shape}>
                  <Link href={item.href} className="group flex flex-col gap-2 md:gap-4">
                    <ArchImage
                      src={item.image}
                      alt={item.imageAlt}
                      shape={item.shape}
                      sizes={imageSizes[item.shape]}
                      className="border-2 border-ink/15 shadow-lg bg-surface"
                      imageClassName="group-hover:scale-105 transition-transform duration-260 ease-card-lift"
                    />
                    <div className="flex flex-col gap-2">
                      <FeaturedWorkRule delay={ruleDelays[item.shape]} />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm uppercase text-ink-muted">
                          {item.figureLabel}
                        </span>
                        <span
                          className={cn(
                            "font-cover text-headline-sm text-ink group-hover:text-coral-accessible transition-colors"
                          )}
                        >
                          {item.clientName}
                        </span>
                      </div>
                    </div>
                  </Link>
                </FeaturedWorkCardMotion>
              </Parallax>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
