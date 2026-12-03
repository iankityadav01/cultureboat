import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-surface py-24 md:py-30">
      <Container className="flex flex-col items-center text-center gap-6 max-w-2xl">
        <span className="font-mono text-mono-sm uppercase text-coral-accessible">
          404 · Page Adrift
        </span>
        <h1 className="font-cover text-cover-lg text-ink">
          This story isn&apos;t in the <span className="italic text-coral-accessible">issue.</span>
        </h1>
        <p className="font-body text-body-md text-ink-muted">
          The page you are looking for may have moved or never set sail. Let&apos;s bring you back
          to port.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-4 min-h-[44px] font-label text-label-lg transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center rounded-full border border-ink/25 hover:border-coral-accessible text-ink hover:text-coral-accessible px-8 py-4 min-h-[44px] font-label text-label-lg transition-colors"
          >
            Explore Work
          </Link>
        </div>
      </Container>
    </section>
  );
}
