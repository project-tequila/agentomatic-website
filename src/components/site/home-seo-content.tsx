import Link from "next/link";

import {
  PHASE6_REQUIRED_HOME_LINKS,
  homeBrandOrg,
  homeCta,
  homeFaqs,
  homeFeatureBlocks,
  homeFeatureLead,
  homeProductDefinition,
} from "@/lib/phase-6-extractability-content";

function HomeFaqAnswer({ question, answer }: { question: string; answer: string }) {
  if (question === "How much does Agentomatic cost?") {
    return (
      <>
        Public plans live on{" "}
        <Link href="/pricing" className="home-seo-content__link">
          /pricing
        </Link>
        : starter at $299/month, growth at $799/month, and enterprise custom. Pick the plan that
        matches call load and how deep you want booking and handoff rules.
      </>
    );
  }

  if (question === "How do I request a voice demo?") {
    return (
      <>
        Request a voice demo on the{" "}
        <Link href="/contact" className="home-seo-content__link">
          /contact
        </Link>{" "}
        page. Tell us where the front desk gets stuck; we use that to shape the live try.
      </>
    );
  }

  if (question === "Where can I read the full product details?") {
    return (
      <>
        Start with the product hub at{" "}
        <Link href="/ai-receptionist" className="home-seo-content__link">
          /ai-receptionist
        </Link>
        . For plans, use{" "}
        <Link href="/pricing" className="home-seo-content__link">
          /pricing
        </Link>
        . To talk to us, use{" "}
        <Link href="/contact" className="home-seo-content__link">
          /contact
        </Link>
        .
      </>
    );
  }

  return <>{answer}</>;
}

/**
 * Crawlable below-fold homepage pack (Phase 6 extractability).
 * Must stay visible in HTML — not sr-only / display:none.
 * Page H1 lives in the immersive hero; this section uses h2/h3 only.
 */
export function HomeSeoContent() {
  return (
    <section
      className="home-seo-content site-container"
      aria-label="Agentomatic AI receptionist overview"
    >
      <div className="home-seo-content__stack">
        <header className="home-seo-content__block">
          <h2 className="home-seo-content__title">{homeProductDefinition.heading}</h2>
          <p className="home-seo-content__body">{homeProductDefinition.body}</p>
        </header>

        <section className="home-seo-content__block" aria-labelledby="home-seo-brand">
          <h2 id="home-seo-brand" className="home-seo-content__title">
            {homeBrandOrg.heading}
          </h2>
          <p className="home-seo-content__body">{homeBrandOrg.body}</p>
        </section>

        <section className="home-seo-content__block" aria-labelledby="home-seo-features">
          <h2 id="home-seo-features" className="home-seo-content__title">
            {homeFeatureLead.heading}
          </h2>
          <p className="home-seo-content__body">{homeFeatureLead.body}</p>
          <div className="home-seo-content__features">
            {homeFeatureBlocks.map((block) => (
              <article key={block.heading} className="home-seo-content__feature">
                <h3 className="home-seo-content__subtitle">{block.heading}</h3>
                <p className="home-seo-content__body">{block.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-seo-content__block" aria-labelledby="home-seo-faq">
          <h2 id="home-seo-faq" className="home-seo-content__title">
            AI receptionist FAQ
          </h2>
          <div className="home-seo-content__faq">
            {homeFaqs.map((faq) => (
              <article key={faq.question} className="home-seo-content__faq-item">
                <h3 className="home-seo-content__subtitle">{faq.question}</h3>
                <p className="home-seo-content__body">
                  <HomeFaqAnswer question={faq.question} answer={faq.answer} />
                </p>
              </article>
            ))}
          </div>
        </section>

        <nav className="home-seo-content__links" aria-label="Product and pricing links">
          <ul className="home-seo-content__link-list">
            {PHASE6_REQUIRED_HOME_LINKS.map((href) => (
              <li key={href}>
                <Link href={href} className="home-seo-content__link">
                  {href === "/ai-receptionist"
                    ? "AI receptionist product hub"
                    : href === "/pricing"
                      ? "Pricing"
                      : "Contact"}
                </Link>
              </li>
            ))}
          </ul>
          <p className="home-seo-content__cta">
            {homeCta.lead}{" "}
            <Link href={homeCta.href} className="home-seo-content__link">
              {homeCta.label}
            </Link>
            .
          </p>
        </nav>
      </div>
    </section>
  );
}
