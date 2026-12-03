import { Suspense } from "react";
import type { Metadata } from "next";
import { RibbonMarquee } from "@/components/sections/RibbonMarquee";
import { WorkCatalog } from "@/components/sections/WorkCatalog";
import { WorkCTA } from "@/components/sections/WorkCTA";
import { WorkStats } from "@/components/sections/WorkStats";
import { JsonLd } from "@/components/seo/JsonLd";
import { brands } from "@/data/work";
import { isBrandCategory, SITE_URL, STUDIO_NAME } from "@/lib/constants";
import { getWorkBreadcrumbJsonLd } from "@/lib/seo";
import type { BrandCategoryFilter } from "@/types";

export const metadata: Metadata = {
  title: "Work — Brands Built on Social",
  description: `Explore 50+ fashion, jewellery, beauty, food, decor, and creator brands built by ${STUDIO_NAME} in New Delhi since 2017.`,
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
  openGraph: {
    title: `Work | ${STUDIO_NAME}`,
    description:
      "Fashion labels, jewellers, cafes and creators. 50+ stories, told one post at a time.",
    url: `${SITE_URL}/work`,
  },
};

interface WorkPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function WorkCatalogWithParams({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  const rawCategory = resolved.category?.toLowerCase();
  const initialCategory: BrandCategoryFilter = isBrandCategory(rawCategory) ? rawCategory : "all";

  return <WorkCatalog brands={brands} initialCategory={initialCategory} />;
}

export default function WorkPage({ searchParams }: WorkPageProps) {
  return (
    <>
      <Suspense fallback={<WorkCatalog brands={brands} initialCategory="all" />}>
        <WorkCatalogWithParams searchParams={searchParams} />
      </Suspense>
      <RibbonMarquee />
      <WorkStats />
      <WorkCTA />
      <JsonLd data={getWorkBreadcrumbJsonLd()} />
    </>
  );
}
