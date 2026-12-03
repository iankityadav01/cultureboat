import { STUDIO_ADDRESS, STUDIO_FOUNDING_YEAR, STUDIO_ISSUE, STUDIO_NAME } from "@/lib/constants";
import type { SocialLink, StatItem, TestimonialItem } from "@/types";

export const siteContent = {
  name: STUDIO_NAME,
  wordmarkFirst: "cultre",
  wordmarkSecond: "BOAT",
  tagline: "Everybody loves a good story. We love to build them.",
  description:
    "Cultre Boat is a New Delhi creative studio founded in 2017, crafting brand strategy, design, PR, and social media for fashion, jewellery, beauty, food, and lifestyle brands.",
  mastheadMetaDesktop: `Delhi • Est. ${STUDIO_FOUNDING_YEAR} • ${STUDIO_ISSUE}`,
  mastheadMetaMobile: `DELHI · ${STUDIO_ISSUE.toUpperCase()}`,
  homeIssueLabel: "The Story Issue",
  workIssueLabelDesktop: "Back Issues — Selected Brands",
  workIssueLabelMobile: "BACK ISSUES — WORK",
  address: STUDIO_ADDRESS,
  copyright: `© ${STUDIO_FOUNDING_YEAR}-2026 ${STUDIO_NAME}`,
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/cultreboat" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/cultre-boat" },
    { label: "Facebook", href: "https://www.facebook.com/CultreBoat" },
  ] satisfies SocialLink[],
};

export const homeHeroContent = {
  headlinePrefix: "Everybody loves a good",
  headlineAccent: "story.",
  leadStrong: "We love to build them.",
  leadBody: "Brand strategy, design, PR and social for brands that want to be remembered.",
  primaryCta: { label: "See our work", href: "/work" },
  secondaryCta: { label: "Start a project", href: "#contact" },
  badgeText: "EVERYBODY LOVES A GOOD STORY • WE LOVE TO BUILD THEM •",
  scrollCue: "Scroll to set sail",
  centerArch: {
    src: "/images/hero-bridal.jpg",
    alt: "Indian bridal couture editorial in crimson and gold",
  },
  leftPolaroid: {
    src: "/images/hero-polki.jpg",
    alt: "Polki and emerald heirloom jewellery styling",
    captionDesktop: "Fig. A — Heirloom Polki",
    captionMobile: "Fig. A · Polki",
  },
  rightPolaroid: {
    src: "/images/hero-saree.jpg",
    alt: "Silk saree editorial against sandstone arches",
    captionDesktop: "Fig. B — New Delhi Archive",
    captionMobile: "Fig. B · Archive",
  },
};

export const homeRibbonsContent = {
  coralRibbon: "Brand Strategy ✦ Design ✦ PR ✦ Social ✦ Influencers ✦ Styling ✦",
  navyRibbonDesktop:
    "Fashion • Bridal • Fine Jewellery • Beauty • Lifestyle • New Delhi • Since 2017 •",
  navyRibbonMobile: "Fashion • Bridal • Fine Jewellery • Beauty • Lifestyle • New Delhi •",
};

export const manifestoContent = {
  topBadge: "No. 01 · Manifesto",
  bottomBadge: "Story-Led Studio",
  // Preserves exact emphasis spans from the reference HTML
  beforeFirst: "We're",
  firstItalic: "marketers",
  middle: ", copywriters, thinkers, social media enthusiasts and",
  secondItalic: "visual designers",
  beforeUnderline: ", but most importantly,",
  underlined: "communicators.",
};

export const homeStatsContent: StatItem[] = [
  { id: "since", value: "2017", numericTarget: 2017, label: "Since" },
  { id: "brands", value: "50+", numericTarget: 50, suffix: "+", label: "Brands served" },
  {
    id: "disciplines",
    value: "3",
    numericTarget: 3,
    label: "Disciplines: Design, PR, Social",
  },
];

export const homeStatsMobileLabels: Record<string, string> = {
  since: "Since",
  brands: "Brands served",
  disciplines: "Design, PR, Social",
};

export const homeTestimonialContent: TestimonialItem = {
  quote:
    "Placeholder quote: Cultre Boat gave our atelier a voice that felt both timeless and electric—our bridal campaign was in every conversation that season.",
  authorName: "Client Name Placeholder",
  authorRole: "Creative Director, Partner Label",
  avatarImage: "/images/client-portrait.jpg",
  avatarAlt: "Client portrait placeholder",
  placeholder: true,
};

export const homeCtaContent = {
  headlinePrefix: "Got a story?",
  headlineAccent: "Let's build it.",
  successMessage: "Message bottled and sent — we'll reply from Green Park within 48 hours.",
};
