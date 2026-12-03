import { Container } from "@/components/ui/Container";
import { workStatsContent } from "@/data/work";

export function WorkStats() {
  return (
    <section aria-label="Archive summary numbers" className="bg-surface-sand py-12 md:py-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
          {workStatsContent.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-row md:flex-col items-center md:items-start justify-between gap-1 border-t border-ink/25 pt-4 md:pt-6"
            >
              <span className="md:order-2 font-mono text-mono-sm uppercase text-ink-muted">
                {stat.label}
              </span>
              <span className="md:order-1 font-cover text-cover-lg text-ink tabular-nums">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
