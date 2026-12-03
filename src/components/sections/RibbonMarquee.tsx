import { Marquee } from "@/components/motion/Marquee";
import { workRibbonsContent } from "@/data/work";

export function RibbonMarquee() {
  return (
    <section
      aria-label="Categories and studio capabilities"
      className="relative py-6 md:py-12 bg-surface overflow-hidden"
    >
      <div className="bg-coral-accessible text-surface py-2 md:py-4 -rotate-2 md:-rotate-3 scale-105 border-y border-ink/20 relative z-20">
        <Marquee direction="left" trackClassName="gap-6 md:gap-8">
          <span className="font-cover text-headline-sm md:text-headline-md uppercase tracking-wider whitespace-nowrap">
            {workRibbonsContent.coralRibbonDesktop}
          </span>
          <span
            className="font-cover text-headline-sm md:text-headline-md uppercase tracking-wider whitespace-nowrap"
            aria-hidden="true"
          >
            {workRibbonsContent.coralRibbonDesktop}
          </span>
        </Marquee>
      </div>

      <div className="bg-primary text-surface py-2 md:py-4 rotate-2 scale-105 mt-4 md:mt-6 relative z-30 border-y border-outline-navy">
        <Marquee direction="right" trackClassName="gap-6 md:gap-8">
          <span className="font-mono text-mono-sm uppercase whitespace-nowrap">
            {workRibbonsContent.navyRibbonDesktop}
          </span>
          <span className="font-mono text-mono-sm uppercase whitespace-nowrap" aria-hidden="true">
            {workRibbonsContent.navyRibbonDesktop}
          </span>
        </Marquee>
      </div>
    </section>
  );
}
