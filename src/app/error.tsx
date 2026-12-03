"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <section className="bg-surface py-24 md:py-30">
      <Container className="flex flex-col items-center text-center gap-6 max-w-2xl">
        <span className="font-mono text-mono-sm uppercase text-coral-accessible">
          Editorial Interrupt
        </span>
        <h1 className="font-cover text-cover-lg text-ink">
          Something went <span className="italic text-coral-accessible">off course.</span>
        </h1>
        <p className="font-body text-body-md text-ink-muted">
          We hit an unexpected snag loading this page. Try refreshing the view below.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-4 min-h-[44px] font-label text-label-lg transition-colors cursor-pointer"
        >
          Try again
        </button>
      </Container>
    </section>
  );
}
