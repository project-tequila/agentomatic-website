import Link from "next/link";

import { SiteCard } from "@/components/site/marketing-page";
import {
  PHASE6_REQUIRED_CONTACT_LINKS,
  contactAnswerBlocks,
  contactCta,
  contactDemoPath,
  contactFaqs,
  contactLegalBrand,
  contactOpening,
  contactProductPointer,
} from "@/lib/phase-6-extractability-content";

function ContactFaqAnswer({ question, answer }: { question: string; answer: string }) {
  if (question === "How do I contact Agentomatic?") {
    return (
      <>
        Use the form on this{" "}
        <Link href="/contact" className="underline underline-offset-2">
          /contact
        </Link>{" "}
        page to request a voice demo or describe where the front desk gets stuck. That’s the public
        path. We don’t list a separate email inbox on this page.
      </>
    );
  }

  if (question === "How much does Agentomatic cost?") {
    return (
      <>
        Public plans live on{" "}
        <Link href="/pricing" className="underline underline-offset-2">
          /pricing
        </Link>
        : starter at $299/month, growth at $799/month, and enterprise custom. Pick the plan that
        matches call load and how deep you want booking and handoff rules.
      </>
    );
  }

  if (question === "Where can I read the full product details?") {
    return (
      <>
        Start with the product hub at{" "}
        <Link href="/ai-receptionist" className="underline underline-offset-2">
          /ai-receptionist
        </Link>
        . For plans, use{" "}
        <Link href="/pricing" className="underline underline-offset-2">
          /pricing
        </Link>
        . Company overview starts at{" "}
        <Link href="/" className="underline underline-offset-2">
          /
        </Link>
        . This contact page is for the voice-demo request, not the full product story.
      </>
    );
  }

  return <>{answer}</>;
}

/**
 * Phase 6 contact extractability — Mahima pack as crawlable HTML above the form.
 */
export function ContactExtractabilitySections() {
  return (
    <div
      className="contact-extractability site-container w-full max-w-3xl pb-4"
      aria-label="Contact Agentomatic overview"
    >
      <article className="site-card mt-6">
        <h2 className="site-card__title">{contactOpening.heading}</h2>
        <p className="site-card__body">{contactOpening.body}</p>
      </article>

      <article className="site-card mt-6">
        <h2 className="site-card__title">{contactLegalBrand.heading}</h2>
        <p className="site-card__body">{contactLegalBrand.body}</p>
      </article>

      <article className="site-card mt-6">
        <h2 className="site-card__title">{contactDemoPath.heading}</h2>
        <p className="site-card__body">{contactDemoPath.body}</p>
      </article>

      <article className="site-card mt-6">
        <h2 className="site-card__title">{contactProductPointer.heading}</h2>
        <p className="site-card__body">
          Agentomatic’s AI receptionist, also called the AI front desk, answers inbound calls,
          qualifies intent, books when your calendar is connected, sends reminders, and hands off to
          your team with context. Built for clinics, firms, and growth teams that still pick up the
          phone. It works for your team, not instead of them. Full product detail lives on{" "}
          <Link href="/ai-receptionist" className="underline underline-offset-2">
            /ai-receptionist
          </Link>
          . Public plans are on{" "}
          <Link href="/pricing" className="underline underline-offset-2">
            /pricing
          </Link>
          : starter at $299/month, growth at $799/month, and enterprise custom. Company home:{" "}
          <Link href="/" className="underline underline-offset-2">
            /
          </Link>
          .
        </p>
      </article>

      <div className="site-grid site-grid--2 mt-6">
        {contactAnswerBlocks.map((block) => (
          <SiteCard key={block.heading}>
            <h2 className="site-card__title">{block.heading}</h2>
            <p className="site-card__body">{block.body}</p>
          </SiteCard>
        ))}
      </div>

      <section className="mt-10" aria-labelledby="contact-faq-heading">
        <h2 id="contact-faq-heading" className="site-card__title mb-4">
          Contact FAQ
        </h2>
        <div className="site-grid site-grid--2">
          {contactFaqs.map((faq) => (
            <SiteCard key={faq.question}>
              <h3 className="site-card__title">{faq.question}</h3>
              <p className="site-card__body">
                <ContactFaqAnswer question={faq.question} answer={faq.answer} />
              </p>
            </SiteCard>
          ))}
        </div>
      </section>

      <p className="site-lead mt-8">
        Ready for a live try? Use the form on this page to{" "}
        <Link href={contactCta.href} className="underline underline-offset-2">
          request a voice demo
        </Link>
        .
      </p>

      <p className="site-card__body mt-4">
        Links:{" "}
        {PHASE6_REQUIRED_CONTACT_LINKS.map((href, index) => (
          <span key={href}>
            {index > 0 ? " · " : null}
            <Link href={href} className="underline underline-offset-2">
              {href}
            </Link>
          </span>
        ))}
      </p>
    </div>
  );
}
