"use client";

import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { CATEGORY_DISPLAY_LABELS } from "@/lib/constants";
import type { Brand } from "@/types";
import { cn } from "@/lib/utils";

interface BrandIndexProps {
  brands: Brand[];
  totalCount: number;
  isFiltered: boolean;
  onResetFilters: () => void;
}

const colSpanClasses: Record<3 | 4 | 5, string> = {
  3: "md:col-span-3",
  4: "md:col-span-4",
  5: "md:col-span-5",
};

const sizeHints: Record<3 | 4 | 5, string> = {
  3: "(max-width: 768px) 46vw, 23vw",
  4: "(max-width: 768px) 46vw, 31vw",
  5: "(max-width: 768px) 92vw, 40vw",
};

function BrandTile({ brand, index }: { brand: Brand; index: number }) {
  const isHighlighted = Boolean(brand.highlighted);
  const colSpan = brand.colSpan ?? 4;
  const shape = brand.shape ?? "square";
  const isMobileSpanTwo = index < 2;

  const content = (
    <>
      <ArchImage src={brand.image} alt={brand.name} shape={shape} sizes={sizeHints[colSpan]} />
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3
            className={cn(
              "font-cover text-title-md md:text-headline-sm transition-colors",
              isHighlighted ? "italic text-surface" : "text-ink group-hover:text-surface"
            )}
          >
            {brand.name}
          </h3>
          <span
            className={cn(
              "font-mono text-mono-sm uppercase transition-colors",
              isHighlighted ? "text-surface" : "text-ink-subtle group-hover:text-surface"
            )}
          >
            {CATEGORY_DISPLAY_LABELS[brand.category]}
          </span>
        </div>
        {brand.instagramUrl ? (
          <span
            className={cn(
              "font-mono text-mono-sm uppercase transition-opacity",
              isHighlighted ? "text-surface" : "hidden md:group-hover:inline text-surface"
            )}
          >
            View on Instagram →
          </span>
        ) : null}
      </div>
    </>
  );

  const cardClasses = cn(
    "group border p-2 md:p-4 transition-colors duration-180 ease-state-change flex flex-col gap-2 md:gap-4",
    isMobileSpanTwo ? "col-span-2" : "col-span-1",
    colSpanClasses[colSpan],
    isHighlighted
      ? "bg-coral-accessible text-surface border-coral-accessible"
      : "border-ink/15 bg-surface-card hover:bg-coral-accessible"
  );

  if (brand.instagramUrl) {
    return (
      <a
        href={brand.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClasses}
      >
        {content}
      </a>
    );
  }

  return <article className={cardClasses}>{content}</article>;
}

export function BrandIndex({ brands, totalCount, isFiltered, onResetFilters }: BrandIndexProps) {
  const groupA = !isFiltered ? brands.slice(0, 10) : brands;
  const groupB = !isFiltered ? brands.slice(10, 20) : [];
  const groupC = !isFiltered ? brands.slice(20) : [];

  return (
    <section id="index" aria-labelledby="brand-index-heading" className="bg-surface py-12 md:py-24">
      <Container>
        <div className="flex items-end justify-between border-b border-ink pb-2 md:pb-4 mb-6 md:mb-12 gap-4">
          <SectionHeading
            id="brand-index-heading"
            eyebrow="The Brand Index"
            prefix="Catalogue of"
            accent="stories."
            eyebrowClassName="text-coral-accessible"
          />

          <span className="font-mono text-mono-sm uppercase text-ink-subtle shrink-0">
            {isFiltered
              ? `${brands.length} Matching · ${totalCount} Total`
              : `20 Featured · ${totalCount} Total`}
          </span>
        </div>

        {brands.length === 0 ? (
          <div className="border border-ink/15 bg-surface-card rounded-2xl p-12 text-center flex flex-col items-center gap-4">
            <p className="font-cover text-headline-md text-ink">No brands matched your filter.</p>
            <p className="font-body text-body-sm text-ink-muted">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-2 min-h-[44px] font-label text-label-md transition-colors cursor-pointer"
            >
              Show all {totalCount} brands
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 items-start">
              {groupA.map((brand, idx) => (
                <BrandTile key={brand.id} brand={brand} index={idx} />
              ))}
            </div>

            {!isFiltered && groupB.length > 0 ? (
              <>
                <WaveDivider label={`+ ${brands.length - 20} more`} />

                <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 items-start">
                  {groupB.map((brand, idx) => (
                    <BrandTile key={brand.id} brand={brand} index={idx + 10} />
                  ))}
                </div>
              </>
            ) : null}

            {!isFiltered && groupC.length > 0 ? (
              <div className="mt-12 pt-12 border-t border-ink/15">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-mono-sm uppercase text-ink-subtle">
                    Complete Archive Roster — More Brands Built on Social
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-ink-subtle">
                    21 — {totalCount}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 items-start">
                  {groupC.map((brand, idx) => (
                    <BrandTile key={brand.id} brand={brand} index={idx + 20} />
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
