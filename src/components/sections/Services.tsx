import { ServicesInteractive } from "@/components/sections/ServicesInteractive";
import { Container } from "@/components/ui/Container";
import { serviceDisciplines, servicesSectionMeta } from "@/data/services";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface py-12 md:py-24 relative"
    >
      <Container className="relative">
        <div className="flex items-end justify-between border-b border-ink pb-4 mb-4 md:mb-6">
          <h2 id="services-heading" className="font-mono text-mono-sm uppercase text-ink-subtle">
            <span className="hidden md:inline">{servicesSectionMeta.labelDesktop}</span>
            <span className="md:hidden">{servicesSectionMeta.labelMobile}</span>
          </h2>
          <span className="font-mono text-mono-sm uppercase text-ink-subtle">
            {servicesSectionMeta.range}
          </span>
        </div>

        <ServicesInteractive disciplines={serviceDisciplines} />
      </Container>
    </section>
  );
}
