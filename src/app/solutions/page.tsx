import type { Metadata } from "next";

import { JsonLd } from "@/components/site/json-ld";
import { SiteCard, SiteMain, SitePageHeader } from "@/components/site/marketing-page";
import { SanityMarketingPage } from "@/components/site/sanity-marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { breadcrumbItemsForPath, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { getPublishedMarketingPageByPath } from "@/sanity/fetch";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return metadataFromMarketingPage(
    "/solutions",
    pageMetadata({
      title: "solutions — agentomatic",
      description:
        "voice agents that answer instantly, qualify leads, book appointments, and hand off with context — not a chatbot, a phone-ready front desk.",
      path: "/solutions",
    })
  );
}

export default async function SolutionsPage() {
  const page = await getPublishedMarketingPageByPath("/solutions");
  if (page?.usage === "full-page") {
    return <SanityMarketingPage page={page} />;
  }

  const solutions = [
    ["inbound calls", "answer instantly, capture intent, and keep the caller moving."],
    ["lead qualification", "ask the right questions, score fit, and send warm context to sales."],
    ["appointments", "book, reschedule, remind, and confirm without a human queue."],
    ["conversation memory", "every call becomes a clean summary your team can use."],
  ];

  const crumbs = breadcrumbItemsForPath("/solutions", "solutions");

  return (
    <SitePageShell>
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <SiteMain>
        <SitePageHeader
          kicker="solutions"
          title="voice agents that do the work after hello."
          lead="not a chatbot. a phone-ready agent that listens, answers, qualifies, schedules, and hands off with context."
        />

        <div className="site-grid site-grid--2">
          {solutions.map(([title, body]) => (
            <SiteCard key={title}>
              <h2 className="site-card__title">{title}</h2>
              <p className="site-card__body">{body}</p>
            </SiteCard>
          ))}
        </div>
      </SiteMain>
    </SitePageShell>
  );
}
