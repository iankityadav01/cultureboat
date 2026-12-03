import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { spotlightStories } from "@/data/work";

export function SpotlightStories() {
  return (
    <section
      aria-label="Spotlight brand case studies"
      className="bg-primary text-on-primary py-12 md:py-24"
    >
      <Container className="flex flex-col gap-12 md:gap-16">
        {spotlightStories.map((story) => {
          if (story.layout === "arch-left") {
            return (
              <Reveal key={story.id}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center pb-8 md:pb-16 border-b border-surface/20">
                  <div className="lg:col-span-6 flex flex-col gap-2">
                    <ArchImage
                      src={story.image}
                      alt={story.imageAlt}
                      shape="arch"
                      sizes="(max-width: 1024px) 92vw, 448px"
                      className="max-w-md w-full border-2 border-surface/20"
                    />
                    <span className="hidden md:block font-mono text-mono-sm uppercase text-on-navy-muted">
                      {story.figureCaption}
                    </span>
                  </div>

                  <div className="lg:col-span-6 flex flex-col gap-4 md:gap-6">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-mono-sm uppercase text-coral-on-navy">
                        {story.number}
                      </span>
                      <span className="font-mono text-mono-sm uppercase text-on-navy-muted">
                        {story.categoryLabel}
                      </span>
                    </div>

                    <h2 className="font-cover text-cover-lg text-surface">{story.title}</h2>

                    <div className="hidden md:flex flex-col gap-2 border-l border-coral-on-navy pl-6">
                      <p className="font-body text-body-md text-on-navy-muted">
                        <strong className="text-surface font-medium">The brief:</strong>{" "}
                        {story.brief}
                      </p>
                      <p className="font-body text-body-md text-on-navy-muted">
                        <strong className="text-surface font-medium">What we did:</strong>{" "}
                        {story.whatWeDid}
                      </p>
                      <p className="font-body text-body-md text-on-navy-muted">
                        <strong className="text-surface font-medium">The result:</strong>{" "}
                        {story.result}
                      </p>
                    </div>

                    <p className="md:hidden font-body text-body-sm text-on-navy-muted">
                      {story.mobileSummary}
                    </p>

                    <a
                      href={story.href}
                      className="inline-flex items-center gap-1 text-coral-on-navy hover:text-surface transition-colors w-fit min-h-[44px]"
                    >
                      <span className="font-label text-label-md md:text-label-lg underline underline-offset-4">
                        Read the story →
                      </span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          }

          if (story.layout === "circle-right") {
            return (
              <Reveal key={story.id}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center pb-8 md:pb-16 border-b border-surface/20">
                  <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-4 md:gap-6">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-mono-sm uppercase text-coral-on-navy">
                        {story.number}
                      </span>
                      <span className="font-mono text-mono-sm uppercase text-on-navy-muted">
                        {story.categoryLabel}
                      </span>
                    </div>

                    <h2 className="font-cover text-cover-lg text-surface">{story.title}</h2>

                    <div className="hidden md:flex flex-col gap-2 border-l border-coral-on-navy pl-6">
                      <p className="font-body text-body-md text-on-navy-muted">
                        <strong className="text-surface font-medium">The brief:</strong>{" "}
                        {story.brief}
                      </p>
                      <p className="font-body text-body-md text-on-navy-muted">
                        <strong className="text-surface font-medium">What we did:</strong>{" "}
                        {story.whatWeDid}
                      </p>
                      <p className="font-body text-body-md text-on-navy-muted">
                        <strong className="text-surface font-medium">The result:</strong>{" "}
                        {story.result}
                      </p>
                    </div>

                    <p className="md:hidden font-body text-body-sm text-on-navy-muted">
                      {story.mobileSummary}
                    </p>

                    <a
                      href={story.href}
                      className="inline-flex items-center gap-1 text-coral-on-navy hover:text-surface transition-colors w-fit min-h-[44px]"
                    >
                      <span className="font-label text-label-md md:text-label-lg underline underline-offset-4">
                        Read the story →
                      </span>
                    </a>
                  </div>

                  <div className="lg:col-span-6 order-1 lg:order-2 relative flex flex-col items-center gap-2">
                    <div
                      className="hidden md:block w-80 h-80 bg-coral-accessible rounded-xl absolute top-6 right-8 z-0"
                      aria-hidden="true"
                    />
                    <div className="relative w-full max-w-xs md:w-80 aspect-square rounded-full overflow-hidden border-2 border-coral-on-navy md:border-surface/30 z-10 shadow-xl bg-surface-sand">
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        sizes="(max-width: 768px) 320px, 320px"
                        className="object-cover"
                      />
                    </div>
                    <span className="hidden md:block font-mono text-mono-sm uppercase text-surface relative z-10">
                      {story.figureCaption}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          }

          return (
            <Reveal key={story.id}>
              <article className="relative rounded-2xl overflow-hidden border border-surface/20 min-h-[280px] md:min-h-[460px] flex items-end bg-noir-navy">
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 768px) 94vw, 1216px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-noir-navy via-noir-navy/70 md:via-noir-navy/65 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 p-6 md:p-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-2 md:gap-6 items-end">
                  <div className="lg:col-span-6 flex flex-col gap-1 md:gap-2">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-mono-sm uppercase text-coral-on-navy">
                        {story.number}
                      </span>
                      <span className="font-mono text-mono-sm uppercase text-on-navy-muted">
                        {story.categoryLabel}
                      </span>
                    </div>
                    <h2 className="font-cover text-cover-lg text-surface">{story.title}</h2>
                  </div>

                  <div className="lg:col-span-6 flex flex-col gap-2">
                    <p className="hidden md:block font-body text-body-md text-surface">
                      <strong className="font-medium">The brief / What we did / The result:</strong>{" "}
                      {story.brief}
                    </p>
                    <a
                      href={story.href}
                      className="inline-flex items-center gap-1 text-coral-on-navy hover:text-surface transition-colors w-fit min-h-[44px]"
                    >
                      <span className="font-label text-label-md md:text-label-lg underline underline-offset-4">
                        Read the story →
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </Container>
    </section>
  );
}
