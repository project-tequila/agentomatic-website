import { PostBody } from "@/components/blog/post-body";
import { SiteMain } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import type { MarketingPageDetail } from "@/sanity/queries";

export function SanityMarketingPage({ page }: { page: MarketingPageDetail }) {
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
      </SiteMain>
    </SitePageShell>
  );
}
