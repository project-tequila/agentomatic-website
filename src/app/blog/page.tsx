import type { Metadata } from "next";
import Link from "next/link";

import { BlogPostListItem } from "@/components/blog/post-list-item";
import { JsonLd } from "@/components/site/json-ld";
import { SiteMain, SitePageHeader } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { BLOG_INDEX } from "@/lib/phase-13-core-eeat-content";
import {
  breadcrumbItemsForPath,
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { getPublishedMarketingPageByPath, getPublishedPosts } from "@/sanity/fetch";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPublishedPosts();
  const fallback = pageMetadata({
    title: BLOG_INDEX.metaTitle,
    description: BLOG_INDEX.metaDescription,
    path: "/blog",
    robots: posts.length === 0 ? { index: false, follow: true } : undefined,
  });

  return metadataFromMarketingPage("/blog", fallback);
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const page = await getPublishedMarketingPageByPath("/blog");
  const heading =
    page?.usage === "blog-index" && page.h1?.trim()
      ? page.h1
      : BLOG_INDEX.h1;
  const crumbs = breadcrumbItemsForPath("/blog", "Shop Talk");

  return (
    <SitePageShell>
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <JsonLd data={faqPageJsonLd(BLOG_INDEX.faqs)} />
      <SiteMain className="site-blog-list">
        <SitePageHeader kicker={BLOG_INDEX.kicker} title={heading} lead={BLOG_INDEX.lead} />

        <div className="site-blog-prose mt-10 w-full max-w-3xl">
          <h2 className="site-blog-prose__heading">What Shop Talk is</h2>
          <p className="site-blog-prose__paragraph">
            Shop Talk is the public blog of Agentomatic on{" "}
            <Link className="site-link" href="/blog">
              https://www.agentomatic.in/blog
            </Link>
            . It&apos;s writing about the phone front desk: the work of answering, qualifying,
            booking, reminding, and handing a caller to a person who already has context.
          </p>
          <p className="site-blog-prose__paragraph">
            These notes are for clinics, firms, and growth teams that still pick up the phone. If
            your day is shaped by routine questions, short interruptions, and stories that thin
            between desk and room, you&apos;re the audience we have in mind.
          </p>

          <h2 className="site-blog-prose__heading">Who writes</h2>
          <p className="site-blog-prose__paragraph">
            Shop Talk is written by Pranay Mukherjee, founder of Agentomatic Innovation Labs Pvt.
            Ltd., with the Agentomatic team. Posts are bylined. We don&apos;t invent guest experts
            or awards to decorate a note.
          </p>

          <h2 className="site-blog-prose__heading">What you will find here</h2>
          <p className="site-blog-prose__paragraph">
            Expect operational scenes and clear language: the interruption tax after a short ring,
            the invisible labour of answering the same questions again, the hand-off gap when intake
            context never fully arrives with the next person. Expect product language that stays
            honest about what an AI front desk (AI receptionist) can do: answer, qualify, book when
            calendars are connected, remind, and hand off with context across phone, WhatsApp,
            email, and calendar, in 100+ languages.
          </p>
          <p className="site-blog-prose__paragraph">
            You won&apos;t find invented customer logos, call-volume brags, or &ldquo;replace your
            receptionist&rdquo; pitches. For plans, see{" "}
            <Link className="site-link" href="/pricing">
              /pricing
            </Link>
            . For a voice demo, see{" "}
            <Link className="site-link" href="/contact">
              /contact
            </Link>
            .
          </p>

          <h2 className="site-blog-prose__heading">How to use these notes</h2>
          <p className="site-blog-prose__paragraph">
            Read a post if the problem sounds like yours. Use it to brief your team or to decide
            whether an AI front desk is even the right next step. Want to hear the product on a live
            line? Request a voice demo at{" "}
            <Link className="site-link" href="/contact">
              https://www.agentomatic.in/contact
            </Link>{" "}
            or email{" "}
            <a className="site-link" href="mailto:pranay@agentomatic.in">
              pranay@agentomatic.in
            </a>
            .
          </p>

          <h2 className="site-blog-prose__heading">Editorial policy</h2>
          <p className="site-blog-prose__paragraph">
            <Link className="site-link" href="/editorial-policy">
              How we write and correct public pages → /editorial-policy
            </Link>
          </p>
        </div>

        <section className="mt-12 w-full" aria-labelledby="blog-latest-notes">
          <h2 id="blog-latest-notes" className="site-blog-prose__heading">
            {BLOG_INDEX.latestNotesHeading}
          </h2>
          {posts.length > 0 ? (
            <div className="site-divider-list mt-6">
              {posts.map((post) => (
                <BlogPostListItem key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <p className="site-lead mt-6">No published notes yet — check back soon.</p>
          )}
        </section>

        <section className="site-blog-prose mt-12 w-full max-w-3xl" aria-label={BLOG_INDEX.faqHeading}>
          {BLOG_INDEX.faqs.map((faq) => (
            <div key={faq.question}>
              <h2 className="site-blog-prose__heading">{faq.question}</h2>
              <p className="site-blog-prose__paragraph">{faq.answer}</p>
            </div>
          ))}
        </section>
      </SiteMain>
    </SitePageShell>
  );
}
