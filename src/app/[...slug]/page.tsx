import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SanityMarketingPage } from "@/components/site/sanity-marketing-page";
import { pageMetadata } from "@/lib/seo";
import { getPublishedMarketingPageByPath } from "@/sanity/fetch";

export const revalidate = 60;

interface MarketingRouteProps {
  params: Promise<{ slug: string[] }>;
}

function pathFromSlug(slug: string[]): string {
  return `/${slug.join("/")}`;
}

export async function generateMetadata({ params }: MarketingRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const path = pathFromSlug(slug);
  const page = await getPublishedMarketingPageByPath(path);

  if (!page || page.usage === "blog-revision") {
    return {
      title: "page not found — agentomatic",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: page.seoTitle || page.h1,
    description: page.seoDescription,
    path,
  });
}

export default async function MarketingRoutePage({ params }: MarketingRouteProps) {
  const { slug } = await params;
  const page = await getPublishedMarketingPageByPath(pathFromSlug(slug));

  if (!page || page.usage !== "full-page") {
    notFound();
  }

  return <SanityMarketingPage page={page} />;
}
