import type { Metadata } from "next";

import { BlogPostListItem } from "@/components/blog/post-list-item";
import { JsonLd } from "@/components/site/json-ld";
import { SiteMain, SitePageHeader } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { breadcrumbItemsForPath, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { getPublishedMarketingPageByPath, getPublishedPosts } from "@/sanity/fetch";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPublishedPosts();
  const fallback = pageMetadata({
    title: "Shop Talk — agentomatic",
    description:
      "Shop Talk on building voice agents people trust — scripts, qualification, and operational memory.",
    path: "/blog",
    robots: posts.length === 0 ? { index: false, follow: true } : undefined,
  });

  return metadataFromMarketingPage("/blog", fallback);
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const page = await getPublishedMarketingPageByPath("/blog");
  const heading = page?.usage === "blog-index" ? page.h1 : "Notes on building voices people trust.";
  const crumbs = breadcrumbItemsForPath("/blog", "Shop Talk");

  return (
    <SitePageShell>
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <SiteMain className="site-blog-list">
        <SitePageHeader
          kicker="Shop Talk"
          title={heading}
          lead="Practical writing on voice agents, qualification flows, and turning calls into memory."
        />

        {posts.length > 0 ? (
          <div className="site-divider-list mt-10">
            {posts.map((post) => (
              <BlogPostListItem key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <p className="site-lead mt-10">No published notes yet — check back soon.</p>
        )}
      </SiteMain>
    </SitePageShell>
  );
}
