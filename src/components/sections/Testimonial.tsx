import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { homeTestimonialContent } from "@/data/site";

export function Testimonial() {
  return (
    <section aria-label="Client testimonial" className="bg-surface py-12 md:py-24">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-6 md:gap-8">
        <span
          className="font-cover text-cover-lg text-coral-accessible leading-none select-none"
          aria-hidden="true"
        >
          “
        </span>

        <Reveal>
          <blockquote className="font-cover text-headline-lg italic text-ink text-pretty">
            {homeTestimonialContent.quote}
          </blockquote>
        </Reveal>

        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-ink/20 shrink-0 bg-surface-sand">
            <Image
              src={homeTestimonialContent.avatarImage}
              alt={homeTestimonialContent.avatarAlt}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="text-left">
            <p className="font-title text-title-md text-ink">{homeTestimonialContent.authorName}</p>
            <span className="font-mono text-mono-sm uppercase text-ink-subtle">
              {homeTestimonialContent.authorRole}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
