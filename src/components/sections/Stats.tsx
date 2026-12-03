import { CountUp } from "@/components/motion/CountUp";
import { Marquee } from "@/components/motion/Marquee";
import { Container } from "@/components/ui/Container";
import { marqueeClients } from "@/data/clients";
import { homeStatsContent, homeStatsMobileLabels } from "@/data/site";

export function Stats() {
  return (
    <section
      aria-label="Studio track record and featured clients"
      className="bg-coral-accessible text-surface py-12 md:py-24 overflow-hidden"
    >
      <Container>
        {/* Desktop 3-column Proof Strip */}
        <div className="hidden md:grid md:grid-cols-3 gap-12 pb-16 border-b border-surface/25">
          {homeStatsContent.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-1">
              <span className="font-cover text-cover-lg text-surface tabular-nums">
                {typeof stat.numericTarget === "number" ? (
                  <CountUp target={stat.numericTarget} suffix={stat.suffix} />
                ) : (
                  stat.value
                )}
              </span>
              <span className="font-mono text-mono-sm uppercase text-surface">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Mobile Key-Value Proof Strip */}
        <div className="md:hidden flex flex-col gap-6 pb-8 border-b border-surface/25">
          {homeStatsContent.map((stat) => (
            <div key={stat.id} className="flex items-center justify-between gap-4">
              <span className="font-mono text-mono-sm uppercase text-surface">
                {homeStatsMobileLabels[stat.id] ?? stat.label}
              </span>
              <span className="font-cover text-cover-lg text-surface tabular-nums">
                {typeof stat.numericTarget === "number" ? (
                  <CountUp target={stat.numericTarget} suffix={stat.suffix} />
                ) : (
                  stat.value
                )}
              </span>
            </div>
          ))}
        </div>
      </Container>

      {/* Scrolling Client Names in Cream */}
      <div className="pt-6 md:pt-8">
        <Marquee direction="left" trackClassName="gap-8 md:gap-12">
          {marqueeClients.map((client) => (
            <span
              key={client}
              className="inline-flex items-center gap-8 md:gap-12 whitespace-nowrap"
            >
              <span className="font-cover text-headline-sm md:text-headline-md text-surface">
                {client}
              </span>
              <span className="text-surface" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}

          {marqueeClients.map((client) => (
            <span
              key={`dup-${client}`}
              aria-hidden="true"
              className="inline-flex items-center gap-8 md:gap-12 whitespace-nowrap"
            >
              <span className="font-cover text-headline-sm md:text-headline-md text-surface">
                {client}
              </span>
              <span className="text-surface">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
