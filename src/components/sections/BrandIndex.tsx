"use client";

import { useMemo, useState } from "react";
import { ArrowDown } from "lucide-react";
import {
  BrandButtonMotion,
  BrandIndexHeading,
  BrandRosterItemMotion,
  BrandTileMotion,
} from "@/components/motion/BrandIndexMotion";
import { BrandProofModal } from "@/components/sections/BrandProofModal";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { CATEGORY_DISPLAY_LABELS, CATEGORY_LABELS } from "@/lib/constants";
import type { Brand, BrandCategoryFilter } from "@/types";
import { cn } from "@/lib/utils";

const INITIAL_PHOTO_COUNT = 6;
const LOAD_MORE_STEP = 6;

interface BrandIndexProps {
  activeCategory: BrandCategoryFilter;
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

function BrandTile({
  brand,
  index,
  onSelect,
}: {
  brand: Brand;
  index: number;
  onSelect: (brand: Brand) => void;
}) {
  const isHighlighted = Boolean(brand.highlighted);
  const colSpan = brand.colSpan ?? 4;
  const shape = brand.shape ?? "square";
  const isMobileSpanTwo = index < 2;

  const cardClasses = cn(
    "group w-full text-left border p-2 md:p-4 transition-colors duration-180 ease-state-change flex flex-col gap-2 md:gap-4 cursor-pointer",
    isHighlighted
      ? "bg-coral-accessible text-surface border-coral-accessible"
      : "border-ink/15 bg-surface-card hover:bg-coral-accessible"
  );

  return (
    <BrandTileMotion
      index={index}
      shape={shape}
      className={cn(isMobileSpanTwo ? "col-span-2" : "col-span-1", colSpanClasses[colSpan])}
    >
      <button type="button" onClick={() => onSelect(brand)} className={cardClasses}>
        <ArchImage
          src={brand.image}
          alt={brand.name}
          shape={shape}
          sizes={sizeHints[colSpan]}
          imageClassName="group-hover:scale-105 transition-transform duration-260 ease-card-lift"
        />
        <div className="flex items-center justify-between gap-2 w-full">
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
          <span
            className={cn(
              "font-mono text-mono-sm uppercase transition-opacity shrink-0",
              isHighlighted ? "text-surface" : "hidden md:group-hover:inline text-surface"
            )}
          >
            3 Proofs →
          </span>
        </div>
      </button>
    </BrandTileMotion>
  );
}

export function BrandIndex({
  activeCategory,
  brands,
  totalCount,
  isFiltered,
  onResetFilters,
}: BrandIndexProps) {
  const [photoLimit, setPhotoLimit] = useState(INITIAL_PHOTO_COUNT);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);

  const showVisualGrid = activeCategory !== "all";
  const visiblePhotoBrands = brands.slice(0, photoLimit);
  const remainingCount = Math.max(0, brands.length - visiblePhotoBrands.length);

  const alphabeticalDirectory = useMemo(
    () => [...brands].sort((a, b) => a.name.localeCompare(b.name)),
    [brands]
  );

  return (
    <section
      id="index"
      aria-labelledby="brand-index-heading"
      className="bg-surface py-10 md:py-16 overflow-hidden"
    >
      <Container>
        {brands.length === 0 ? (
          <div className="border border-ink/15 bg-surface-card rounded-2xl p-12 text-center flex flex-col items-center gap-4">
            <p className="font-cover text-headline-md text-ink">No brands matched your filter.</p>
            <p className="font-body text-body-sm text-ink-muted">
              Try clearing your search or switching back to all categories.
            </p>
            <BrandButtonMotion>
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center justify-center rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-2 min-h-[44px] font-label text-label-md transition-colors cursor-pointer"
              >
                Show all {totalCount} brands
              </button>
            </BrandButtonMotion>
          </div>
        ) : showVisualGrid ? (
          <>
            <div className="flex items-end justify-between border-b border-ink pb-2 md:pb-4 mb-6 md:mb-12 gap-4">
              <BrandIndexHeading>
                <SectionHeading
                  id="brand-index-heading"
                  eyebrow={`${CATEGORY_LABELS[activeCategory]} · The Brand Index`}
                  prefix="Catalogue of"
                  accent="stories."
                  eyebrowClassName="text-coral-accessible"
                />
              </BrandIndexHeading>

              <span className="font-mono text-mono-sm uppercase text-ink-subtle shrink-0">
                {`${visiblePhotoBrands.length} Illustrated · ${brands.length} Matching`}
              </span>
            </div>

            {/* Editorial photo grid — shown when a category filter is active */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 items-start">
              {visiblePhotoBrands.map((brand, idx) => (
                <BrandTile key={brand.id} brand={brand} index={idx} onSelect={setSelectedBrand} />
              ))}
            </div>

            {remainingCount > 0 ? (
              <>
                <WaveDivider label={`+ ${remainingCount} more`} />

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <BrandButtonMotion>
                    <button
                      type="button"
                      onClick={() => setPhotoLimit((prev) => prev + LOAD_MORE_STEP)}
                      className="inline-flex items-center gap-2 rounded-full bg-coral-accessible hover:bg-coral-hover text-on-primary px-8 py-3 min-h-[44px] font-label text-label-md transition-colors cursor-pointer"
                    >
                      <span>Show {Math.min(LOAD_MORE_STEP, remainingCount)} more with visuals</span>
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </BrandButtonMotion>

                  {photoLimit > INITIAL_PHOTO_COUNT ? (
                    <button
                      type="button"
                      onClick={() => setPhotoLimit(INITIAL_PHOTO_COUNT)}
                      className="inline-flex items-center justify-center rounded-full border border-ink/25 hover:border-coral-accessible text-ink hover:text-coral-accessible px-6 py-3 min-h-[44px] font-label text-label-md transition-colors cursor-pointer"
                    >
                      Collapse to {INITIAL_PHOTO_COUNT}
                    </button>
                  ) : null}
                </div>
              </>
            ) : photoLimit > INITIAL_PHOTO_COUNT ? (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setPhotoLimit(INITIAL_PHOTO_COUNT)}
                  className="inline-flex items-center justify-center rounded-full border border-ink/25 hover:border-coral-accessible text-ink hover:text-coral-accessible px-6 py-3 min-h-[44px] font-label text-label-md transition-colors cursor-pointer"
                >
                  Collapse back to {INITIAL_PHOTO_COUNT}
                </button>
              </div>
            ) : null}
          </>
        ) : (
          /* Complete A–Z Directory — shown when "All" is selected */
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
              <BrandIndexHeading>
                <span className="font-mono text-mono-sm uppercase text-coral-accessible block mb-1">
                  Complete Directory · A–Z
                </span>
                <h2 id="brand-index-heading" className="font-cover text-cover-lg text-ink">
                  {isFiltered ? (
                    <>
                      <span className="italic">{alphabeticalDirectory.length}</span> matching{" "}
                      {alphabeticalDirectory.length === 1 ? "story" : "stories"}.
                    </>
                  ) : (
                    <>
                      All <span className="italic">{alphabeticalDirectory.length}</span> stories.
                    </>
                  )}
                </h2>
              </BrandIndexHeading>

              <p className="font-body text-body-sm text-ink-muted max-w-xs">
                Select any label below to inspect social proof, grid snapshots, and campaign frames.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
              {alphabeticalDirectory.map((brand, idx) => (
                <BrandRosterItemMotion key={brand.id} index={idx}>
                  <button
                    type="button"
                    onClick={() => setSelectedBrand(brand)}
                    className="group w-full min-h-[48px] text-left flex items-center justify-between gap-4 border-b border-ink/15 py-3.5 hover:border-coral-accessible/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-mono-sm text-ink-subtle tabular-nums shrink-0 w-6">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-cover text-title-lg text-ink group-hover:text-coral-accessible transition-colors truncate">
                        {brand.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline font-mono text-mono-sm uppercase text-ink-subtle">
                        {CATEGORY_LABELS[brand.category]}
                      </span>
                      <span className="font-mono text-mono-sm uppercase text-coral-accessible transition-transform duration-180 group-hover:translate-x-1">
                        3 Proofs →
                      </span>
                    </div>
                  </button>
                </BrandRosterItemMotion>
              ))}
            </div>
          </div>
        )}
      </Container>

      <BrandProofModal brand={selectedBrand} onClose={() => setSelectedBrand(null)} />
    </section>
  );
}
