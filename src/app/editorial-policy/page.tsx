import type { Metadata } from "next";
import Link from "next/link";

import { SiteMain } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { EDITORIAL_POLICY } from "@/lib/phase-13-core-eeat-content";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: EDITORIAL_POLICY.metaTitle,
    description: EDITORIAL_POLICY.metaDescription,
    path: "/editorial-policy",
  });
}

export default function EditorialPolicyPage() {
  return (
    <SitePageShell>
      <SiteMain>
        <article className="site-blog-article w-full max-w-3xl">
          <header className="site-page-header w-full">
            <p className="site-kicker">{EDITORIAL_POLICY.kicker}</p>
            <h1 className="site-display">{EDITORIAL_POLICY.h1}</h1>
          </header>

          <div className="site-blog-prose mt-10 w-full">
            <h2 className="site-blog-prose__heading">What this policy covers</h2>
            <p className="site-blog-prose__paragraph">
              This page explains how Agentomatic Innovation Labs Pvt. Ltd. writes and maintains
              public content on{" "}
              <a className="site-link" href="https://www.agentomatic.in">
                https://www.agentomatic.in
              </a>
              , including Shop Talk posts under{" "}
              <Link className="site-link" href="/blog">
                /blog
              </Link>
              , marketing pages, and product explainers. It&apos;s not a medical, legal, or
              financial advice policy. Product claims stay inside what we ship and price publicly.
            </p>

            <h2 className="site-blog-prose__heading">Who writes</h2>
            <p className="site-blog-prose__paragraph">
              Shop Talk and product pages are written by the Agentomatic team. Named Shop Talk posts
              are bylined to Pranay Mukherjee, founder of Agentomatic Innovation Labs Pvt. Ltd. We
              don&apos;t invent guest experts, awards, or credentials to dress up a page.
            </p>

            <h2 className="site-blog-prose__heading">What we aim for</h2>
            <p className="site-blog-prose__paragraph">
              We write for clinics, firms, and growth teams that still pick up the phone. The
              product is a phone-ready AI front desk (also called an AI receptionist): it answers,
              qualifies, books when calendars are connected, reminds, and hands off to a person with
              context. Channels in one thread can include phone, WhatsApp, email, and calendar.
              Language coverage is 100+ languages. Plan prices live only on{" "}
              <Link className="site-link" href="/pricing">
                /pricing
              </Link>
              .
            </p>
            <p className="site-blog-prose__paragraph">
              We prefer clear operational language over slogans. We don&apos;t invent call volumes,
              conversion lifts, customer logos, or case studies.
            </p>

            <h2 className="site-blog-prose__heading">How we review product claims</h2>
            <p className="site-blog-prose__paragraph">
              Before a page or post states what the product does, we check it against the live
              product truths on this site and our locked pricing page. If a claim can&apos;t be
              verified from those sources, we cut it or rewrite it as a general industry observation
              that doesn&apos;t name Agentomatic as proof.
            </p>
            <p className="site-blog-prose__paragraph">
              Marketing pages and Shop Talk notes may describe problems phone-front teams already
              know: missed context, interruption cost, routine questions that eat the day. Those
              scenes are illustrative. They aren&apos;t customer testimonials unless a named
              customer has approved a quote in writing (we haven&apos;t published any).
            </p>

            <h2 className="site-blog-prose__heading">Updates</h2>
            <p className="site-blog-prose__paragraph">
              We update pages when the product, pricing, or contact path changes, or when we find an
              error. Material changes to a Shop Talk post should show an updated date when the
              publishing system records one. Older posts may keep their original publish date if the
              edit is small (typos, links, wording).
            </p>

            <h2 className="site-blog-prose__heading">Corrections</h2>
            <p className="site-blog-prose__paragraph">
              If something on this site is wrong (a product fact, a price, a contact path, or a
              factual claim in Shop Talk), email{" "}
              <a className="site-link" href="mailto:pranay@agentomatic.in">
                pranay@agentomatic.in
              </a>{" "}
              with the URL and what looks incorrect. We&apos;ll review and correct the page when the
              error is confirmed. We don&apos;t promise a fixed response time.
            </p>
            <p className="site-blog-prose__paragraph">
              Until we have real corrections to list, the corrected page itself is the record.
            </p>

            <h2 className="site-blog-prose__heading">Contact</h2>
            <p className="site-blog-prose__paragraph">
              Questions about this policy, Shop Talk, or a voice demo:{" "}
              <Link className="site-link" href="/contact">
                https://www.agentomatic.in/contact
              </Link>{" "}
              or{" "}
              <a className="site-link" href="mailto:pranay@agentomatic.in">
                pranay@agentomatic.in
              </a>
              .
            </p>
          </div>
        </article>
      </SiteMain>
    </SitePageShell>
  );
}
