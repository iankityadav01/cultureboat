import { Stagger, StaggerItem } from "@/components/motion/Stagger";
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
          <SectionHeading
            id="voyage-heading"
            eyebrow={processSectionMeta.eyebrow}
            prefix={processSectionMeta.headingPrefix}
            accent={processSectionMeta.headingAccent}
            eyebrowClassName="text-coral-on-navy"
            headingClassName="text-on-primary"
            accentClassName="text-coral-on-navy"
          />

          <div className="flex items-center gap-2 text-coral-on-navy" aria-hidden="true">
            <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="w-9 md:w-12">
              <path
                d="M4 16L13 22H35L44 16H4Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M24 16V3L34 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M24 3L14 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="hidden md:inline font-mono text-mono-sm uppercase text-on-navy-muted">
              {processSectionMeta.stopsLabel}
            </span>
          </div>
        </div>

        {/* Desktop Wavy Coral Path + 4 Columns */}
        <div className="relative">
          <svg
            viewBox="0 0 1200 100"
            fill="none"
            className="hidden lg:block w-full h-24 text-coral-on-navy mb-4"
            aria-hidden="true"
          >
            <path
              d="M20 50 C 180 10, 280 90, 420 50 C 560 10, 660 90, 800 50 C 940 10, 1040 90, 1180 50"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <circle cx="40" cy="46" r="7" fill="#E0457B" stroke="#FAF7F2" strokeWidth="2" />
            <circle cx="420" cy="50" r="7" fill="#E0457B" stroke="#FAF7F2" strokeWidth="2" />
            <circle cx="800" cy="50" r="7" fill="#E0457B" stroke="#FAF7F2" strokeWidth="2" />
            <circle cx="1160" cy="54" r="7" fill="#E0457B" stroke="#FAF7F2" strokeWidth="2" />
          </svg>

          {/* Vertical dashed timeline for mobile */}
          <div className="relative pl-6 md:pl-0">
            <div
              className="md:hidden absolute left-[5px] top-2 bottom-2 border-l-2 border-dashed border-coral-on-navy"
              aria-hidden="true"
            />

            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {voyageSteps.map((step) => (
                <StaggerItem key={step.number} className="relative flex flex-col gap-1">
                  <span
                    className="md:hidden w-3 h-3 rounded-full bg-coral-accessible border border-surface absolute -left-[24px] top-1.5"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-mono-sm text-coral-on-navy">{step.number}</span>
                  <h3 className="font-cover text-headline-sm text-on-primary">{step.title}</h3>
                  <p className="font-body text-body-sm text-on-navy-muted">{step.description}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}
