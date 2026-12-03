"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandIndex } from "@/components/sections/BrandIndex";
import { FilterBar } from "@/components/sections/FilterBar";
import { SpotlightStories } from "@/components/sections/SpotlightStories";
import { WorkHero } from "@/components/sections/WorkHero";
import type { Brand, BrandCategoryFilter } from "@/types";

interface WorkCatalogProps {
  brands: Brand[];
  initialCategory?: BrandCategoryFilter;
}

export function WorkCatalog({ brands, initialCategory = "all" }: WorkCatalogProps) {
  const pathname = usePathname();
  const [activeCategory, setActiveCategory] = useState<BrandCategoryFilter>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return brands.filter((brand) => {
      const matchesCat = activeCategory === "all" || brand.category === activeCategory;
      const matchesSearch = !q || brand.name.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, brands, searchQuery]);

  const isFiltered = activeCategory !== "all" || searchQuery.trim().length > 0;

  const countLabel = !isFiltered
    ? `SHOWING ${brands.length} BRANDS`
    : `SHOWING ${filteredBrands.length} ${filteredBrands.length === 1 ? "BRAND" : "BRANDS"}`;

  const syncCategoryToUrl = (nextCategory: BrandCategoryFilter) => {
    setActiveCategory(nextCategory);
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    if (nextCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", nextCategory);
    }

    const queryString = params.toString();
    const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  const resetFilters = () => {
    setSearchQuery("");
    syncCategoryToUrl("all");
  };

  return (
    <>
      <WorkHero countLabel={countLabel} />
      <FilterBar
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        visibleCount={filteredBrands.length}
        onCategoryChange={syncCategoryToUrl}
        onSearchChange={setSearchQuery}
      />
      <SpotlightStories />
      <BrandIndex
        brands={filteredBrands}
        totalCount={brands.length}
        isFiltered={isFiltered}
        onResetFilters={resetFilters}
      />
    </>
  );
}
