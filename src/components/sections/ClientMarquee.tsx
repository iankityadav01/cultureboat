import { Marquee } from "@/components/motion/Marquee";
import { homeRibbonsContent } from "@/data/site";

export function ClientMarquee() {
  return (
    <section
      aria-label="Studio disciplines and specialties"
      className="relative py-6 md:py-12 bg-surface overflow-hidden"
    >
      {/* Ribbon 1: Coral tilted -2 deg */}
      <div className="bg-coral-accessible md:bg-coral text-surface md:text-ink py-2 md:py-4 -rotate-2 scale-105 border-y border-ink/20 relative z-20">
        <Marquee direction="left" trackClassName="gap-6 md:gap-8">
          <span className="font-cover text-headline-sm md:text-headline-md uppercase tracking-wider whitespace-nowrap">
            {homeRibbonsContent.coralRibbon}
          </span>
          <span
            className="font-cover text-headline-sm md:text-headline-md uppercase tracking-wider whitespace-nowrap"
            aria-hidden="true"
          >
            {homeRibbonsContent.coralRibbon}
          </span>
          <span
            className="font-cover text-headline-sm md:text-headline-md uppercase tracking-wider whitespace-nowrap"
            aria-hidden="true"
          >
            {homeRibbonsContent.coralRibbon}
          </span>
        </Marquee>
      </div>

      {/* Ribbon 2: Navy tilted +2 deg */}
      <div className="bg-primary text-surface py-2 md:py-4 rotate-2 scale-105 mt-4 md:mt-2 relative z-30 border-y border-outline-navy">
        <Marquee direction="right" trackClassName="gap-6 md:gap-8">
          <span className="font-mono text-mono-sm uppercase whitespace-nowrap">
            {homeRibbonsContent.navyRibbonDesktop}
          </span>
          <span className="font-mono text-mono-sm uppercase whitespace-nowrap" aria-hidden="true">
            {homeRibbonsContent.navyRibbonDesktop}
          </span>
          <span className="font-mono text-mono-sm uppercase whitespace-nowrap" aria-hidden="true">
            {homeRibbonsContent.navyRibbonDesktop}
          </span>
        </Marquee>
      </div>
    </section>
  );
}
