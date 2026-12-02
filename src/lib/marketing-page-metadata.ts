import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import { getPublishedMarketingPageByPath } from "@/sanity/fetch";

export async function metadataFromMarketingPage(
  path: string,
  fallback: Metadata
): Promise<Metadata> {
  const page = await getPublishedMarketingPageByPath(path);
  if (!page) {
    return fallback;
  }

  const title = page.seoTitle || (typeof fallback.title === "string" ? fallback.title : page.h1);
  const description =
    page.seoDescription || (typeof fallback.description === "string" ? fallback.description : undefined);

  return pageMetadata({
    title,
    description,
    path,
  });
}
