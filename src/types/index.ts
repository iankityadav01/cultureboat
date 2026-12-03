export type BrandCategory =
  "fashion" | "accessories" | "lifestyle" | "beauty" | "food" | "decor" | "creators";

export type BrandCategoryFilter = "all" | BrandCategory;

export type BrandCardShape = "arch" | "square" | "tall" | "circle" | "wide";

export interface Brand {
  id: string;
  name: string;
  category: BrandCategory;
  image: string;
  instagramUrl?: string;
  featured?: boolean;
  /** Layout shape & column span metadata for the editorial Work grid */
  shape?: BrandCardShape;
  colSpan?: 3 | 4 | 5;
  highlighted?: boolean;
}

export interface NavItem {
  label: string;
  mobilePrefix: string;
  href: string;
  todoNote?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ServiceDiscipline {
  id: string;
  number: string;
  title: string;
  mobileTitle?: string;
  description: string;
  mobileCtaLabel: string;
  previewImage: string;
  previewAlt: string;
  href: string;
  defaultActive?: boolean;
}

export interface VoyageStep {
  number: string;
  title: string;
  description: string;
}

export interface FeaturedCase {
  id: string;
  figureLabel: string;
  discipline: string;
  clientName: string;
  image: string;
  imageAlt: string;
  shape: "arch" | "landscape" | "circle";
  href: string;
}

export interface SpotlightStory {
  id: string;
  number: string;
  categoryLabel: string;
  figureCaption: string;
  title: string;
  image: string;
  imageAlt: string;
  layout: "arch-left" | "circle-right" | "full-bleed";
  brief: string;
  whatWeDid: string;
  result: string;
  mobileSummary: string;
  href: string;
  placeholder: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
}

export interface TestimonialItem {
  quote: string;
  authorName: string;
  authorRole: string;
  avatarImage: string;
  avatarAlt: string;
  placeholder: boolean;
}
