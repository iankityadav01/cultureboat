import { Reveal } from "@/components/motion/Reveal";
import { StickerBadge } from "@/components/ui/Badge";
import { manifestoContent } from "@/data/site";

export function About() {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      className="bg-primary text-on-primary py-16 md:py-30 px-4 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto md:px-8 relative text-center flex flex-col items-center gap-6 md:block">
        {/* Top Floating Sticker Badge */}
        <StickerBadge
          variant="coralSoft"
          rotation="-6"
          className="md:absolute md:-top-6 md:left-0 z-20"
        >
          {manifestoContent.topBadge}
        </StickerBadge>

        {/* Doodles (Desktop) */}
        <svg
          width="42"
          height="42"
          viewBox="0 0 42 42"
          fill="none"
          aria-hidden="true"
          className="hidden md:block text-coral-on-navy absolute -top-4 right-6"
        >
          <path
            d="M21 3L25 16L38 21L25 26L21 39L17 26L4 21L17 16L21 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <svg
          width="56"
          height="24"
          viewBox="0 0 56 24"
          fill="none"
          aria-hidden="true"
          className="hidden md:block text-coral-on-navy absolute bottom-0 left-6"
        >
          <path
            d="M2 16C10 4 18 4 26 16C34 28 42 4 54 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        <Reveal>
          <h2
            id="manifesto-heading"
            className="font-cover text-cover-lg text-on-primary text-balance"
          >
            {manifestoContent.beforeFirst}{" "}
            <span className="italic text-coral-on-navy">{manifestoContent.firstItalic}</span>
            {manifestoContent.middle}{" "}
            <span className="italic text-coral-on-navy">{manifestoContent.secondItalic}</span>
            {manifestoContent.beforeUnderline}{" "}
            <span className="underline decoration-coral-on-navy underline-offset-4 md:underline-offset-8">
              {manifestoContent.underlined}
            </span>
          </h2>
        </Reveal>

        {/* Bottom Floating Sticker Badge */}
        <StickerBadge variant="sand" rotation="6" className="md:absolute md:-bottom-6 md:right-0">
          {manifestoContent.bottomBadge}
        </StickerBadge>
      </div>
    </section>
  );
}
