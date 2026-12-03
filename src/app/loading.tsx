import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <section className="bg-surface py-24" aria-busy="true" aria-label="Loading page">
      <Container className="flex flex-col gap-6 animate-pulse">
        <div className="h-4 w-40 rounded-full bg-surface-sand" />
        <div className="h-16 w-3/4 rounded-xl bg-surface-sand" />
        <div className="h-64 w-full max-w-md rounded-t-full bg-surface-sand mx-auto mt-6" />
      </Container>
    </section>
  );
}
