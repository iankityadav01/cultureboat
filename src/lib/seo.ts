import type { Metadata } from "next";
import {
  SITE_URL,
  STUDIO_CITY,
  STUDIO_COUNTRY,
  STUDIO_FOUNDING_YEAR,
  STUDIO_NAME,
  STUDIO_POSTAL_CODE,
} from "@/lib/constants";
import { siteContent } from "@/data/site";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${STUDIO_NAME} — The Story Issue | Delhi Creative Studio`,
    template: `%s | ${STUDIO_NAME}`,
  },
  description: siteContent.description,
  applicationName: STUDIO_NAME,
  authors: [{ name: STUDIO_NAME, url: SITE_URL }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: STUDIO_NAME,
    title: `${STUDIO_NAME} — The Story Issue`,
    description: siteContent.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO_NAME} — The Story Issue`,
    description: siteContent.description,
  },
};

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: STUDIO_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    description: siteContent.description,
    foundingDate: String(STUDIO_FOUNDING_YEAR),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Green Park",
      addressLocality: STUDIO_CITY,
      postalCode: STUDIO_POSTAL_CODE,
      addressCountry: STUDIO_COUNTRY,
    },
    sameAs: siteContent.socialLinks.map((item) => item.href),
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: STUDIO_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
  };
}

export function getWorkBreadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: `${SITE_URL}/work`,
      },
    ],
  };
}
