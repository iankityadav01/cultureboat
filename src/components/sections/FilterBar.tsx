"use client";

import { Search } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { BrandCategoryFilter } from "@/types";

const FILTER_ORDER: ReadonlyArray<BrandCategoryFilter> = [
  "all",
  "fashion",
  "accessories",
  "lifestyle",
  "beauty",
  "food",
  "decor",
  "creators",
];

interface FilterBarProps {
  activeCategory: BrandCategoryFilter;
  searchQuery: string;
  visibleCount: number;
  onCategoryChange: (next: BrandCategoryFilter) => void;
  onSearchChange: (next: string) => void;
}

export function FilterBar({
  activeCategory,
  searchQuery,
  visibleCount,
  onCategoryChange,
  onSearchChange,
}: FilterBarProps) {
  return (
    <section
      aria-label="Filter brands"
      className="bg-surface border-y border-coral-accessible/40 sticky top-[93px] md:top-[105px] z-40"
    >
      <Container className="py-2 md:py-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 md:gap-4">
        <div
          className="flex items-center gap-1 md:gap-2 overflow-x-auto lg:flex-wrap no-scrollbar py-1"
          role="group"
          aria-label="Filter brands by category"
        >
          {FILTER_ORDER.map((category) => (
            <Chip
              key={category}
              selected={activeCategory === category}
              onClick={() => onCategoryChange(category)}
            >
              {CATEGORY_LABELS[category]}
            </Chip>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <label className="relative flex items-center w-full lg:w-64">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search a brand…"
              aria-label="Search a brand"
              className="w-full min-h-[44px] rounded-full border border-coral-accessible/50 bg-surface-card pl-12 pr-4 py-1 text-body-sm text-ink placeholder:text-ink-subtle focus:border-coral-accessible focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-accessible"
            />
          </label>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {visibleCount} {visibleCount === 1 ? "brand" : "brands"}
        </p>
      </Container>
    </section>
  );
}
