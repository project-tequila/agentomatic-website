/**
 * Phase 13 CORE-EEAT pack — claim-safe copy for `/editorial-policy`, `/blog` index lift,
 * and Shop Talk author EEAT card.
 * Source: marketing/drafts/agentomatic/phase-13-core-eeat/
 */

export type Phase13Faq = {
  question: string;
  answer: string;
};

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export const EDITORIAL_POLICY = {
  kicker: "trust",
  h1: "Editorial and corrections policy",
  metaTitle: "Editorial and corrections policy — agentomatic",
  metaDescription:
    "How Agentomatic writes Shop Talk, reviews product claims, and corrects mistakes on agentomatic.in.",
  sectionHeadings: [
    "What this policy covers",
    "Who writes",
    "What we aim for",
    "How we review product claims",
    "Updates",
    "Corrections",
    "Contact",
  ] as const,
  sections: [
    {
      heading: "What this policy covers",
      paragraphs: [
        "This page explains how Agentomatic Innovation Labs Pvt. Ltd. writes and maintains public content on https://www.agentomatic.in, including Shop Talk posts under /blog, marketing pages, and product explainers. It's not a medical, legal, or financial advice policy. Product claims stay inside what we ship and price publicly.",
      ],
    },
    {
      heading: "Who writes",
      paragraphs: [
        "Shop Talk and product pages are written by the Agentomatic team. Named Shop Talk posts are bylined to Pranay Mukherjee, founder of Agentomatic Innovation Labs Pvt. Ltd. We don't invent guest experts, awards, or credentials to dress up a page.",
      ],
    },
    {
      heading: "What we aim for",
      paragraphs: [
        "We write for clinics, firms, and growth teams that still pick up the phone. The product is a phone-ready AI front desk (also called an AI receptionist): it answers, qualifies, books when calendars are connected, reminds, and hands off to a person with context. Channels in one thread can include phone, WhatsApp, email, and calendar. Language coverage is 100+ languages. Plan prices live only on /pricing.",
        "We prefer clear operational language over slogans. We don't invent call volumes, conversion lifts, customer logos, or case studies.",
      ],
    },
    {
      heading: "How we review product claims",
      paragraphs: [
        "Before a page or post states what the product does, we check it against the live product truths on this site and our locked pricing page. If a claim can't be verified from those sources, we cut it or rewrite it as a general industry observation that doesn't name Agentomatic as proof.",
        "Marketing pages and Shop Talk notes may describe problems phone-front teams already know: missed context, interruption cost, routine questions that eat the day. Those scenes are illustrative. They aren't customer testimonials unless a named customer has approved a quote in writing (we haven't published any).",
      ],
    },
    {
      heading: "Updates",
      paragraphs: [
        "We update pages when the product, pricing, or contact path changes, or when we find an error. Material changes to a Shop Talk post should show an updated date when the publishing system records one. Older posts may keep their original publish date if the edit is small (typos, links, wording).",
      ],
    },
    {
      heading: "Corrections",
      paragraphs: [
        "If something on this site is wrong (a product fact, a price, a contact path, or a factual claim in Shop Talk), email pranay@agentomatic.in with the URL and what looks incorrect. We'll review and correct the page when the error is confirmed. We don't promise a fixed response time.",
        "Until we have real corrections to list, the corrected page itself is the record.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Questions about this policy, Shop Talk, or a voice demo: https://www.agentomatic.in/contact or pranay@agentomatic.in.",
      ],
    },
  ],
} as const;

export const BLOG_INDEX = {
  kicker: "Shop Talk",
  h1: "Notes on the phone front desk, for teams that still pick up.",
  lead:
    "Shop Talk is Agentomatic’s public writing on routine calls, interruptions, thin hand-offs, and how an AI front desk should help without replacing your people.",
  metaTitle: "Shop Talk — notes for phone-front teams | agentomatic",
  metaDescription:
    "Shop Talk from Agentomatic: operational writing on missed context, interruption cost, and routine call load — for clinics, firms, and growth teams that still answer the phone.",
  introSections: [
    {
      heading: "What Shop Talk is",
      paragraphs: [
        "Shop Talk is the public blog of Agentomatic on https://www.agentomatic.in/blog. It's writing about the phone front desk: the work of answering, qualifying, booking, reminding, and handing a caller to a person who already has context.",
        "These notes are for clinics, firms, and growth teams that still pick up the phone. If your day is shaped by routine questions, short interruptions, and stories that thin between desk and room, you're the audience we have in mind.",
      ],
    },
    {
      heading: "Who writes",
      paragraphs: [
        "Shop Talk is written by Pranay Mukherjee, founder of Agentomatic Innovation Labs Pvt. Ltd., with the Agentomatic team. Posts are bylined. We don't invent guest experts or awards to decorate a note.",
      ],
    },
    {
      heading: "What you will find here",
      paragraphs: [
        "Expect operational scenes and clear language: the interruption tax after a short ring, the invisible labour of answering the same questions again, the hand-off gap when intake context never fully arrives with the next person. Expect product language that stays honest about what an AI front desk (AI receptionist) can do: answer, qualify, book when calendars are connected, remind, and hand off with context across phone, WhatsApp, email, and calendar, in 100+ languages.",
        "You won't find invented customer logos, call-volume brags, or “replace your receptionist” pitches. For plans, see /pricing. For a voice demo, see /contact.",
      ],
    },
    {
      heading: "How to use these notes",
      paragraphs: [
        "Read a post if the problem sounds like yours. Use it to brief your team or to decide whether an AI front desk is even the right next step. Want to hear the product on a live line? Request a voice demo at https://www.agentomatic.in/contact or email pranay@agentomatic.in.",
      ],
    },
    {
      heading: "Editorial policy",
      paragraphs: [
        "How we write and correct public pages → /editorial-policy",
      ],
    },
  ],
  latestNotesHeading: "Latest notes",
  faqHeading: "Shop Talk FAQ",
  faqs: [
    {
      question: "What is Shop Talk?",
      answer:
        "Shop Talk is Agentomatic’s blog about phone-front desk work and how a phone-ready AI front desk should behave for teams that still answer the phone.",
    },
    {
      question: "Who is Shop Talk for?",
      answer:
        "Clinics, firms, and growth teams whose staff still pick up — and who feel the cost of routine calls, interruptions, and thin hand-offs.",
    },
    {
      question: "Who writes Shop Talk?",
      answer:
        "Pranay Mukherjee, founder of Agentomatic Innovation Labs Pvt. Ltd., with the Agentomatic team.",
    },
    {
      question: "Is Shop Talk a case-study library?",
      answer:
        "No. It is operational writing. We do not invent testimonials or lift metrics here.",
    },
  ] as const satisfies readonly Phase13Faq[],
} as const;

/** Short author card variant from 02-author-byline-eeat.md (preferred over micro). */
export const AUTHOR_EEAT = {
  displayName: "Pranay Mukherjee",
  bylineSuffix: "founder, Agentomatic Innovation Labs Pvt. Ltd.",
  cardHeading: "About the author",
  cardBody:
    "Pranay Mukherjee is the founder of Agentomatic Innovation Labs Pvt. Ltd., the company behind agentomatic: a phone-ready AI front desk for clinics, firms, and growth teams that still answer the phone. He writes Shop Talk about the operational problems those teams already feel: routine questions that eat the day, the cost of interrupting real work for a short call, and context that drops between the desk and the next person who picks up.\n\nShop Talk is practical, not a case-study gallery. We don't invent customer logos or lift metrics here. For a voice demo, use https://www.agentomatic.in/contact or email pranay@agentomatic.in.",
  variant: "short" as const,
} as const;

export function formatAuthorByline(authorName: string | null | undefined): string | null {
  if (!authorName) return null;
  if (authorName === AUTHOR_EEAT.displayName) {
    return `${AUTHOR_EEAT.displayName}, ${AUTHOR_EEAT.bylineSuffix}`;
  }
  return authorName;
}

export function shouldShowAuthorEeatCard(authorName: string | null | undefined): boolean {
  return authorName === AUTHOR_EEAT.displayName;
}

export function editorialPolicyCrawlablePlainText(): string {
  return [
    EDITORIAL_POLICY.h1,
    ...EDITORIAL_POLICY.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join("\n");
}

export function blogIndexCrawlablePlainText(): string {
  return [
    BLOG_INDEX.h1,
    BLOG_INDEX.lead,
    ...BLOG_INDEX.introSections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
    BLOG_INDEX.latestNotesHeading,
    BLOG_INDEX.faqHeading,
    ...BLOG_INDEX.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join("\n");
}
