import Image from "next/image";
import { RotatingBadge } from "@/components/motion/RotatingBadge";
import { Container } from "@/components/ui/Container";
import { workHeroContent } from "@/data/work";

interface WorkHeroProps {
  countLabel: string;
}

export function WorkHero({ countLabel }: WorkHeroProps) {
  return (
    <section
      aria-labelledby="work-hero-heading"
      className="bg-surface pt-6 md:pt-12 pb-12 md:pb-16 relative overflow-hidden"
    >
      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left (7 cols): Giant Headline + Intro + Live Count */}
          <div className="lg:col-span-7 relative z-20 flex flex-col gap-4 md:gap-6">
            <span className="font-mono text-mono-sm uppercase text-coral-accessible">
              {workHeroContent.eyebrow}
            </span>

            <h1 id="work-hero-heading" className="font-cover text-cover-xl text-ink text-balance">
              {workHeroContent.headlinePrefix}{" "}
              <span className="italic text-coral-accessible">{workHeroContent.headlineAccent}</span>{" "}
              {workHeroContent.headlineSuffix}
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-ink-muted max-w-prose text-pretty">
              {workHeroContent.intro}
            </p>

            <div className="flex items-center gap-2 md:gap-4 pt-1">
              <svg
                width="24"
                height="14"
                viewBox="0 0 36 18"
                fill="none"
                className="text-coral-accessible shrink-0"
                aria-hidden="true"
              >
                <path d="M2 12L10 17H26L34 12H2Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M18 12V2L26 12" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span className="font-mono text-mono-sm uppercase text-ink" aria-live="polite">
                {countLabel}
              </span>
            </div>
          </div>

          {/* Right (5 cols): Overlapping Tall Arch + Two Tilted Polaroids + Rotating Badge */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-2 lg:pt-0">
            <div className="relative w-64 sm:w-72 aspect-[3/4] rounded-t-full overflow-hidden border-2 border-ink/15 shadow-xl bg-surface-sand z-10">
              <Image
                src={workHeroContent.archImage.src}
                alt={workHeroContent.archImage.alt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 256px, 288px"
                className="object-cover"
              />
            </div>

            {/* Tilted Polaroid Top-Left */}
            <div className="hidden md:block w-36 -rotate-6 bg-surface-card p-1 pb-4 rounded-sm shadow-lg border border-outline-subtle absolute -top-4 left-0 z-20">
              <div className="relative aspect-square overflow-hidden rounded-sm bg-surface-elevated">
                <Image
                  src={workHeroContent.polaroidTop.src}
                  alt={workHeroContent.polaroidTop.alt}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <span className="font-mono text-mono-sm text-ink-subtle block mt-1">
                {workHeroContent.polaroidTop.caption}
              </span>
            </div>

            {/* Tilted Polaroid Bottom-Right */}
            <div className="hidden md:block w-36 rotate-6 bg-surface-card p-1 pb-4 rounded-sm shadow-lg border border-outline-subtle absolute -bottom-4 right-0 z-20">
              <div className="relative aspect-square overflow-hidden rounded-sm bg-surface-elevated">
                <Image
                  src={workHeroContent.polaroidBottom.src}
                  alt={workHeroContent.polaroidBottom.alt}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <span className="font-mono text-mono-sm text-ink-subtle block mt-1">
                {workHeroContent.polaroidBottom.caption}
              </span>
            </div>

            {/* Rotating Circular Text Badge */}
            <RotatingBadge
              text={workHeroContent.badgeText}
              className="absolute -bottom-2 md:-bottom-6 right-2 md:right-auto md:left-1 w-24 h-24 md:w-28 md:h-28 z-30"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
