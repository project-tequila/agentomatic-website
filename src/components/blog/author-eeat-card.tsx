import Link from "next/link";

import { AUTHOR_EEAT } from "@/lib/phase-13-core-eeat-content";

/**
 * Crawlable Shop Talk author EEAT card (short variant).
 * Code-first — no Sanity fields. No Person JSON-LD. No headshot.
 */
export function AuthorEeatCard() {
  const [lead, closing] = AUTHOR_EEAT.cardBody.split("\n\n");

  return (
    <aside
      id="author"
      className="mt-12 w-full border-t border-[var(--rumik-surface-border)] pt-8"
      aria-labelledby="author-eeat-heading"
    >
      <h2 id="author-eeat-heading" className="site-blog-prose__heading mt-0">
        {AUTHOR_EEAT.cardHeading}
      </h2>
      <p className="site-blog-prose__paragraph">{lead}</p>
      {closing ? (
        <p className="site-blog-prose__paragraph">
          Shop Talk is practical, not a case-study gallery. We don&apos;t invent customer logos or
          lift metrics here. For a voice demo, use{" "}
          <Link className="site-link" href="/contact">
            https://www.agentomatic.in/contact
          </Link>{" "}
          or email{" "}
          <a className="site-link" href="mailto:pranay@agentomatic.in">
            pranay@agentomatic.in
          </a>
          .
        </p>
      ) : null}
    </aside>
  );
}
