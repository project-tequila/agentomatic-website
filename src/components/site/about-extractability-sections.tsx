import Link from "next/link";

import { SiteCard } from "@/components/site/marketing-page";
import {
  aboutBeliefs,
  aboutFaqs,
  aboutLegalBrand,
  aboutOpening,
} from "@/lib/phase-6-extractability-content";

function AboutFaqAnswer({ question, answer }: { question: string; answer: string }) {
  if (question === "Where do I learn how the product works?") {
    return (
      <>
        Read the product hub at{" "}
        <Link href="/ai-receptionist" className="underline underline-offset-2">
          /ai-receptionist
        </Link>
        . Plans and public prices are on{" "}
        <Link href="/pricing" className="underline underline-offset-2">
          /pricing
        </Link>{" "}
        ($299 / $799 / custom).
      </>
    );
  }

  if (question === "How do I get in touch?") {
    return (
      <>
        Request a voice demo on{" "}
        <Link href="/contact" className="underline underline-offset-2">
          /contact
        </Link>
        . Use that form when you want a live try or need to describe where the front desk gets
        stuck.
      </>
    );
  }

  return <>{answer}</>;
}

type AboutExtractabilitySectionsProps = {
  /** When true, include opening + legal (code fallback). Sanity path already has a short intro. */
  includeEntityLead?: boolean;
};

/**
 * Phase 6 about extractability blocks — shared by code fallback and Sanity full-page supplement.
 */
export function AboutExtractabilitySections({
  includeEntityLead = true,
}: AboutExtractabilitySectionsProps) {
  return (
    <div className="about-extractability">
      {includeEntityLead ? (
        <>
          <p className="site-lead mt-6 max-w-3xl">{aboutOpening}</p>
          <article className="site-card mt-10">
            <h2 className="site-card__title">legal and brand</h2>
            <p className="site-card__body">{aboutLegalBrand}</p>
          </article>
        </>
      ) : (
        <article className="site-card mt-10">
          <h2 className="site-card__title">legal and brand</h2>
          <p className="site-card__body">{aboutLegalBrand}</p>
          <p className="site-card__body mt-3">{aboutOpening}</p>
        </article>
      )}

      <article className="site-card mt-6">
        <h2 className="site-card__title">the product</h2>
        <p className="site-card__body">
          The full product story lives on{" "}
          <Link href="/ai-receptionist" className="underline underline-offset-2">
            /ai-receptionist
          </Link>
          : how the AI receptionist answers, qualifies, books when connected, reminds, and
          warm-transfers. This about page is who we are; that hub is what the desk does.
        </p>
      </article>

      <div className="site-grid site-grid--2 mt-10">
        {aboutBeliefs.map((belief) => (
          <SiteCard key={belief.heading}>
            <h2 className="site-card__title">{belief.heading}</h2>
            <p className="site-card__body">{belief.body}</p>
          </SiteCard>
        ))}
      </div>

      <section className="mt-10" aria-labelledby="about-faq-heading">
        <h2 id="about-faq-heading" className="site-card__title mb-4">
          about FAQ
        </h2>
        <div className="site-grid site-grid--2">
          {aboutFaqs.map((faq) => (
            <SiteCard key={faq.question}>
              <h3 className="site-card__title">{faq.question}</h3>
              <p className="site-card__body">
                <AboutFaqAnswer question={faq.question} answer={faq.answer} />
              </p>
            </SiteCard>
          ))}
        </div>
      </section>
    </div>
  );
}
