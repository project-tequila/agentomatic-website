import type { Metadata } from "next";

import { PostBody } from "@/components/blog/post-body";
import { ContactExtractabilitySections } from "@/components/site/contact-extractability-sections";
import { ContactSection } from "@/components/site/contact-section";
import { JsonLd } from "@/components/site/json-ld";
import { SitePageShell } from "@/components/site/site-page-shell";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { contactFaqs } from "@/lib/phase-6-extractability-content";
import {
  breadcrumbItemsForPath,
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { getPublishedMarketingPageByPath } from "@/sanity/fetch";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return metadataFromMarketingPage(
    "/contact",
    pageMetadata({
      // Option A (Phase 11 P2a): brand is embedded as "contact agentomatic" —
      // do not wrap with withBrandTitle or the suffix doubles.
      title: "request a voice demo | contact agentomatic",
      description:
        "request a voice demo with agentomatic — ask about pricing, or tell us where your front desk gets stuck.",
      path: "/contact",
    })
  );
}

export default async function ContactPage() {
  const page = await getPublishedMarketingPageByPath("/contact");
  const intro = page?.usage === "contact" ? page : null;
  const crumbs = breadcrumbItemsForPath("/contact", intro?.h1 || "contact");

  return (
    <SitePageShell>
      <JsonLd data={faqPageJsonLd(contactFaqs)} />
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <main id="main-content" className="site-main site-main--contact" tabIndex={-1}>
        {intro ? (
          <article className="site-blog-article site-container w-full max-w-3xl pb-4">
            <h1 className="site-display">{intro.h1}</h1>
            {intro.body?.length ? (
              <div className="mt-6">
                <PostBody value={intro.body} />
              </div>
            ) : null}
          </article>
        ) : null}
        <ContactExtractabilitySections />
        {/* Keep form chrome as the sole h1 when Sanity intro is absent (Mahima pack). */}
        <ContactSection headingLevel={intro ? "h2" : "h1"} />
      </main>
    </SitePageShell>
  );
}
