import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  HeroArchFrame,
  HeroBadgePop,
  HeroGlide,
  HeroPolaroid,
  HeroScrollCue,
  HeroTapScale,
} from "@/components/motion/HeroMotion";
import { Parallax } from "@/components/motion/Parallax";
import { RotatingBadge } from "@/components/motion/RotatingBadge";
import { Container } from "@/components/ui/Container";
import { homeHeroContent } from "@/data/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-surface pt-6 md:pt-12 pb-12 md:pb-16 relative overflow-hidden"
    >
      <Container className="relative">
        {/* Giant Magazine Headline Overlapping Center Arch */}
        <HeroGlide
          y={34}
          initialOpacity={0.35}
          duration={0.7}
          className="relative z-20 text-center max-w-5xl mx-auto pointer-events-none"
        >
          <h1 id="hero-heading" className="font-cover text-cover-xl text-ink text-balance">
            {homeHeroContent.headlinePrefix}{" "}
            <span className="inline-block italic text-coral-accessible">
              {homeHeroContent.headlineAccent}
            </span>
          </h1>
        </HeroGlide>

        {/* Layered Photo Composition: Center Arch + Two Tilted Polaroids + Rotating Badge */}
        <div className="relative -mt-2 md:-mt-12 z-10 grid grid-cols-12 items-center gap-6">
          {/* Left Column (Desktop Polaroid A + Copy & CTAs) */}
          <div className="order-2 lg:order-1 col-span-12 lg:col-span-4 flex flex-col gap-8 pt-4 lg:pt-8 items-center lg:items-start text-center lg:text-left">
            <Parallax range={24} className="hidden lg:block">
              <HeroPolaroid
                restRotate={-6}
                initialRotate={-16}
                hoverRotate={-1}
                initialX={-24}
                initialY={46}
                delay={0.1}
                className="w-56 bg-surface-card p-2 pb-6 rounded-sm shadow-lg border border-outline-subtle relative"
              >
                <div
                  className="w-16 h-4 bg-surface-sand/80 absolute -top-2 left-1/2 -translate-x-1/2 rotate-2"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-elevated">
                  <Image
                    src={homeHeroContent.leftPolaroid.src}
                    alt={homeHeroContent.leftPolaroid.alt}
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </div>
                <span className="font-mono text-mono-sm text-ink-subtle block mt-2">
                  {homeHeroContent.leftPolaroid.captionDesktop}
                </span>
              </HeroPolaroid>
            </Parallax>

            <HeroGlide
              y={32}
              initialOpacity={0}
              delay={0.18}
              duration={0.65}
              className="flex flex-col gap-4 max-w-sm items-center lg:items-start"
            >
              <p className="font-body text-body-md text-ink-muted text-pretty">
                <strong className="font-semibold text-ink">{homeHeroContent.leadStrong}</strong>{" "}
                {homeHeroContent.leadBody}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-6">
                <HeroTapScale>
                  <Link
                    href={homeHeroContent.primaryCta.href}
                    className="inline-flex items-center justify-center rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-4 min-h-[44px] font-label text-label-lg transition-colors duration-180 ease-state-change"
                  >
                    {homeHeroContent.primaryCta.label}
                  </Link>
                </HeroTapScale>

                <a
                  href={homeHeroContent.secondaryCta.href}
                  className="group inline-flex items-center gap-1 text-ink hover:text-coral-accessible transition-colors duration-180 ease-state-change min-h-[44px]"
                >
                  <span className="font-label text-label-lg underline underline-offset-4">
                    {homeHeroContent.secondaryCta.label}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-180 ease-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </HeroGlide>
          </div>

          {/* Center Tall Arch Photo + Rotating Stamp */}
          <div className="order-1 lg:order-2 col-span-12 lg:col-span-4 flex justify-center">
            <div className="relative w-72 sm:w-80 lg:w-full max-w-sm">
              <HeroArchFrame className="relative w-full aspect-[3/4] rounded-t-full overflow-hidden border-2 border-ink/15 shadow-xl bg-surface-sand">
                <Image
                  src={homeHeroContent.centerArch.src}
                  alt={homeHeroContent.centerArch.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 384px"
                  className="object-cover"
                />
              </HeroArchFrame>

              <HeroBadgePop className="absolute -bottom-4 -right-2 md:right-0">
                <RotatingBadge
                  text={homeHeroContent.badgeText}
                  className="w-28 h-28 md:w-32 md:h-32"
                />
              </HeroBadgePop>
            </div>
          </div>

          {/* Right Column (Mobile Side-by-Side Polaroids + Desktop Polaroid B) */}
          <div className="order-3 col-span-12 lg:col-span-4 flex justify-center lg:justify-end pt-2 lg:pt-16">
            {/* Mobile & Tablet 2-polaroid pair matching Stitch Mobile */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-md lg:hidden items-center">
              <HeroPolaroid
                restRotate={-3}
                initialRotate={-10}
                initialX={-14}
                initialY={32}
                delay={0.14}
                interactive={false}
                className="bg-surface-card p-1 pb-4 rounded-sm shadow-md border border-outline-subtle relative"
              >
                <div
                  className="w-12 h-3 bg-surface-sand/80 absolute -top-1.5 left-1/2 -translate-x-1/2 rotate-2"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-elevated">
                  <Image
                    src={homeHeroContent.leftPolaroid.src}
                    alt={homeHeroContent.leftPolaroid.alt}
                    fill
                    sizes="(max-width: 640px) 44vw, 200px"
                    className="object-cover"
                  />
                </div>
                <span className="font-mono text-mono-sm text-ink-subtle block mt-1">
                  {homeHeroContent.leftPolaroid.captionMobile}
                </span>
              </HeroPolaroid>

              <HeroPolaroid
                restRotate={3}
                initialRotate={10}
                initialX={14}
                initialY={36}
                delay={0.22}
                interactive={false}
                className="bg-surface-card p-1 pb-4 rounded-sm shadow-md border border-outline-subtle relative"
              >
                <div
                  className="w-12 h-3 bg-surface-sand/80 absolute -top-1.5 left-1/2 -translate-x-1/2 -rotate-3"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-elevated">
                  <Image
                    src={homeHeroContent.rightPolaroid.src}
                    alt={homeHeroContent.rightPolaroid.alt}
                    fill
                    sizes="(max-width: 640px) 44vw, 200px"
                    className="object-cover"
                  />
                </div>
                <span className="font-mono text-mono-sm text-ink-subtle block mt-1">
                  {homeHeroContent.rightPolaroid.captionMobile}
                </span>
              </HeroPolaroid>
            </div>

            {/* Desktop Polaroid B */}
            <Parallax range={-24} className="hidden lg:block">
              <HeroPolaroid
                restRotate={6}
                initialRotate={16}
                hoverRotate={1}
                initialX={24}
                initialY={52}
                delay={0.18}
                className="w-60 bg-surface-card p-2 pb-6 rounded-sm shadow-lg border border-outline-subtle relative"
              >
                <div
                  className="w-16 h-4 bg-surface-sand/80 absolute -top-2 left-1/2 -translate-x-1/2 -rotate-3"
                  aria-hidden="true"
                />
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-elevated">
                  <Image
                    src={homeHeroContent.rightPolaroid.src}
                    alt={homeHeroContent.rightPolaroid.alt}
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                </div>
                <span className="font-mono text-mono-sm text-ink-subtle block mt-2">
                  {homeHeroContent.rightPolaroid.captionDesktop}
                </span>
              </HeroPolaroid>
            </Parallax>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <HeroScrollCue className="mt-8 md:mt-12 flex items-center justify-center gap-2 md:gap-4 text-ink-subtle">
          <svg
            width="36"
            height="12"
            viewBox="0 0 36 12"
            fill="none"
            aria-hidden="true"
            className="text-coral-accessible w-7 md:w-9"
          >
            <path
              d="M1 6C4 2 7 2 10 6C13 10 16 10 19 6C22 2 25 2 28 6C31 10 34 10 35 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-mono text-mono-sm uppercase">{homeHeroContent.scrollCue}</span>
          <svg
            width="36"
            height="12"
            viewBox="0 0 36 12"
            fill="none"
            aria-hidden="true"
            className="text-coral-accessible w-7 md:w-9"
          >
            <path
              d="M1 6C4 2 7 2 10 6C13 10 16 10 19 6C22 2 25 2 28 6C31 10 34 10 35 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </HeroScrollCue>
      </Container>
    </section>
  );
}
