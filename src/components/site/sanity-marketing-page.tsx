import { PostBody } from "@/components/blog/post-body";
import { JsonLd } from "@/components/site/json-ld";
import { SiteMain } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { extractFaqsFromPortableText } from "@/lib/extract-faqs-from-body";
import {
  breadcrumbItemsForPath,
  breadcrumbJsonLd,
  faqPageJsonLd,
  SOFTWARE_APPLICATION_SCHEMA_PATHS,
  softwareApplicationJsonLd,
} from "@/lib/seo";
import type { MarketingPageDetail } from "@/sanity/queries";

const softwareApplicationPaths = new Set<string>(SOFTWARE_APPLICATION_SCHEMA_PATHS);

export function SanityMarketingPage({ page }: { page: MarketingPageDetail }) {
  const faqs = extractFaqsFromPortableText(page.body);
  const faqLd = faqs.length > 0 ? <JsonLd data={faqPageJsonLd(faqs)} /> : null;
  const productLd = softwareApplicationPaths.has(page.path) ? (
    <JsonLd data={softwareApplicationJsonLd()} />
  ) : null;
  const crumbs = breadcrumbItemsForPath(page.path, page.h1);
  const breadcrumbLd = crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null;

  return (
    <SitePageShell>
      {faqLd}
      {productLd}
      {breadcrumbLd}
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
      </SiteMain>
    </SitePageShell>
  );
}
