import type { Metadata } from "next";

import { AboutExtractabilitySections } from "@/components/site/about-extractability-sections";
import { SiteMain, SitePageHeader } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PostBody } from "@/components/blog/post-body";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { pageMetadata } from "@/lib/seo";
import { getPublishedMarketingPageByPath } from "@/sanity/fetch";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return metadataFromMarketingPage(
    "/about",
    pageMetadata({
      title: "about — agentomatic",
      description:
        "Agentomatic builds AI copilots for businesses — a phone-ready AI receptionist (AI front desk) for clinics, firms, and growth teams.",
      path: "/about",
    })
  );
}

export default async function AboutPage() {
  const page = await getPublishedMarketingPageByPath("/about");

  // Live production publishes about as Sanity full-page (thin). Keep that HTML,
  // then append Phase 6 extractability sections so no-JS density meets criteria
  // without a silent Sanity rewrite.
  if (page?.usage === "full-page") {
    return (
      <SitePageShell>
        <SiteMain>
          <article className="site-blog-article w-full max-w-3xl">
            <header className="site-page-header w-full">
              <h1 className="site-display">{page.h1}</h1>
            </header>
            {page.body?.length ? (
              <div className="mt-10 w-full">
                <PostBody value={page.body} />
              </div>
            ) : null}
          </article>
          <AboutExtractabilitySections includeEntityLead={false} />
        </SiteMain>
      </SitePageShell>
    );
  }

  return (
    <SitePageShell>
      <SiteMain>
        <SitePageHeader
          kicker="about"
          title="ai front desk for teams that still pick up the phone."
        />
        <AboutExtractabilitySections includeEntityLead />
      </SiteMain>
    </SitePageShell>
  );
}
