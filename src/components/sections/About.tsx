import {
  ManifestoEmphasis,
  ManifestoReveal,
  ManifestoStarDoodle,
  ManifestoSticker,
  ManifestoUnderline,
  ManifestoWaveDoodle,
} from "@/components/motion/AboutMotion";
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
        <ManifestoSticker
          direction="top-left"
          delay={0.12}
          className="md:absolute md:-top-6 md:left-0 z-20"
        >
          <StickerBadge variant="coralSoft" rotation="-6">
            {manifestoContent.topBadge}
          </StickerBadge>
        </ManifestoSticker>

        {/* Doodles (Desktop) */}
        <ManifestoStarDoodle className="hidden md:block text-coral-on-navy absolute -top-4 right-6" />
        <ManifestoWaveDoodle className="hidden md:block text-coral-on-navy absolute bottom-0 left-6" />

        <ManifestoReveal>
          <h2
            id="manifesto-heading"
            className="font-cover text-cover-lg text-on-primary text-balance"
          >
            {manifestoContent.beforeFirst}{" "}
            <ManifestoEmphasis delay={0.16} className="inline-block italic text-coral-on-navy">
              {manifestoContent.firstItalic}
            </ManifestoEmphasis>
            {manifestoContent.middle}{" "}
            <ManifestoEmphasis delay={0.26} className="inline-block italic text-coral-on-navy">
              {manifestoContent.secondItalic}
            </ManifestoEmphasis>
            {manifestoContent.beforeUnderline}{" "}
            <ManifestoUnderline>{manifestoContent.underlined}</ManifestoUnderline>
          </h2>
        </ManifestoReveal>

        {/* Bottom Floating Sticker Badge */}
        <ManifestoSticker
          direction="bottom-right"
          delay={0.24}
          className="md:absolute md:-bottom-6 md:right-0"
        >
          <StickerBadge variant="sand" rotation="6">
            {manifestoContent.bottomBadge}
          </StickerBadge>
        </ManifestoSticker>
      </div>
    </section>
  );
}
