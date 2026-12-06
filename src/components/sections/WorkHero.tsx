import { ArrowDown, ArrowRight } from "lucide-react";
import {
  WorkHeroBackdrop,
  WorkHeroBackCard,
  WorkHeroBoat,
  WorkHeroLedgerCard,
  WorkHeroLedgerRow,
  WorkHeroSticker,
  WorkHeroText,
} from "@/components/motion/WorkHeroMotion";
import { StickerBadge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { workHeroContent } from "@/data/work";

export function WorkHero() {
  return (
    <section
      aria-labelledby="work-hero-heading"
      className="bg-surface pt-8 md:pt-14 pb-12 md:pb-20 relative overflow-hidden"
    >
      <WorkHeroBackdrop />

      <Container className="relative z-10">
        {/* Typographic Editorial Spread (Zero Images) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left (7 cols): Giant Headline + Intro + Quick Jump Actions */}
          <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
            <WorkHeroText y={30} initialOpacity={0.35}>
              <h1 id="work-hero-heading" className="font-cover text-cover-xl text-ink text-balance">
                {workHeroContent.headlinePrefix}{" "}
                <span className="italic text-coral-accessible">
                  {workHeroContent.headlineAccent}
                </span>{" "}
                {workHeroContent.headlineSuffix}
              </h1>
            </WorkHeroText>

            <WorkHeroText y={22} initialOpacity={0} delay={0.14}>
              <p className="font-body text-body-md md:text-body-lg text-ink-muted max-w-prose text-pretty">
                {workHeroContent.intro}
              </p>
            </WorkHeroText>

            <WorkHeroText
              y={18}
              initialOpacity={0}
              delay={0.22}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#index"
                className="inline-flex items-center gap-2 rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-7 py-3.5 min-h-[44px] font-label text-label-md transition-colors duration-180 ease-state-change"
              >
                <span>{workHeroContent.browseCta}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 text-ink hover:text-coral-accessible min-h-[44px] font-label text-label-md transition-colors"
              >
                <span className="underline underline-offset-4">{workHeroContent.contactCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-180 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </WorkHeroText>
          </div>

          {/* Right (5 cols): Editorial Archive Ledger Card */}
          <div className="lg:col-span-5 relative pt-2 lg:pt-0">
            <WorkHeroBackCard className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-surface-sand border border-ink/15" />

            <WorkHeroLedgerCard className="relative z-10 rounded-2xl bg-primary text-on-primary p-6 md:p-8 border border-outline-navy shadow-xl flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-surface/15 pb-3">
                <span className="font-mono text-mono-sm uppercase text-coral-on-navy">
                  {workHeroContent.ledgerEyebrow}
                </span>
                <WorkHeroBoat className="text-coral-on-navy">
                  <svg width="28" height="16" viewBox="0 0 48 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 16L13 22H35L44 16H4Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M24 16V3L34 16"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M24 3L14 16"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </WorkHeroBoat>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="font-cover text-cover-lg text-coral-on-navy tabular-nums leading-none">
                  {workHeroContent.ledgerTotal}
                </span>
                <span className="font-body text-body-sm text-on-navy-muted">
                  {workHeroContent.ledgerTotalLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-2 border-t border-surface/15 pt-4">
                {workHeroContent.ledgerCategories.map((cat, idx) => (
                  <WorkHeroLedgerRow
                    key={cat.label}
                    index={idx}
                    className="flex items-baseline justify-between border-b border-surface/10 py-1.5"
                  >
                    <span className="font-mono text-mono-sm uppercase text-surface">
                      {cat.label}
                    </span>
                    <span className="font-mono text-mono-sm text-coral-on-navy tabular-nums">
                      {cat.count}
                    </span>
                  </WorkHeroLedgerRow>
                ))}
              </div>
            </WorkHeroLedgerCard>

            <WorkHeroSticker className="hidden sm:block absolute -bottom-3 -left-3 z-20">
              <StickerBadge variant="coralSoft" rotation="-3">
                {workHeroContent.stickerLabel}
              </StickerBadge>
            </WorkHeroSticker>
          </div>
        </div>
      </Container>
    </section>
  );
}
