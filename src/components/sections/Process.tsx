import {
  VoyageBoat,
  VoyageChartPath,
  VoyageHeading,
  VoyageMobileDot,
  VoyageMobileLine,
  VoyageStepMotion,
} from "@/components/motion/ProcessMotion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSectionMeta, voyageSteps } from "@/data/process";

export function Process() {
  return (
    <section
      aria-labelledby="voyage-heading"
      className="bg-primary text-on-primary py-12 md:py-24 relative overflow-hidden"
    >
      <Container>
        <div className="flex items-end justify-between gap-4 mb-8 md:mb-16">
          <VoyageHeading>
            <SectionHeading
              id="voyage-heading"
              eyebrow={processSectionMeta.eyebrow}
              prefix={processSectionMeta.headingPrefix}
              accent={processSectionMeta.headingAccent}
              eyebrowClassName="text-coral-on-navy"
              headingClassName="text-on-primary"
              accentClassName="text-coral-on-navy"
            />
          </VoyageHeading>

          <VoyageBoat stopsLabel={processSectionMeta.stopsLabel} />
        </div>

        {/* Desktop Wavy Coral Path + 4 Columns */}
        <div className="relative">
          <VoyageChartPath />

          {/* Vertical dashed timeline for mobile */}
          <div className="relative pl-6 md:pl-0">
            <VoyageMobileLine />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {voyageSteps.map((step, index) => (
                <VoyageStepMotion
                  key={step.number}
                  index={index}
                  className="relative flex flex-col gap-1"
                >
                  <VoyageMobileDot index={index} />
                  <span className="font-mono text-mono-sm text-coral-on-navy">{step.number}</span>
                  <h3 className="font-cover text-headline-sm text-on-primary">{step.title}</h3>
                  <p className="font-body text-body-sm text-on-navy-muted">{step.description}</p>
                </VoyageStepMotion>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
