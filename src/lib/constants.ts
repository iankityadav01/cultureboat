import type { BrandCategory, BrandCategoryFilter } from "@/types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://cultreboat.com";

export const STUDIO_NAME = "Cultre Boat";
export const STUDIO_FOUNDING_YEAR = 2017;
export const STUDIO_ADDRESS = "Green Park, New Delhi 110016";
export const STUDIO_CITY = "New Delhi";
export const STUDIO_POSTAL_CODE = "110016";
export const STUDIO_COUNTRY = "IN";
export const STUDIO_ISSUE = "Issue 2026";
export const STUDIO_THEME_COLOR = "#2A4862";

export const CATEGORY_LABELS: Record<BrandCategoryFilter, string> = {
  all: "All",
  fashion: "Fashion",
  accessories: "Accessories",
  lifestyle: "Lifestyle",
  beauty: "Beauty",
  food: "Food",
  decor: "Decor/Home",
  creators: "Creators",
};

export const CATEGORY_DISPLAY_LABELS: Record<BrandCategory, string> = {
  fashion: "Fashion",
  accessories: "Accessories",
  lifestyle: "Lifestyle",
  beauty: "Beauty",
  food: "Food",
  decor: "Decor / Home",
  creators: "Creators",
};

export const VALID_CATEGORIES: ReadonlyArray<BrandCategory> = [
  "fashion",
  "accessories",
  "lifestyle",
  "beauty",
  "food",
  "decor",
  "creators",
];

export function isBrandCategory(value: string | undefined): value is BrandCategory {
  return Boolean(value && VALID_CATEGORIES.includes(value as BrandCategory));
}
