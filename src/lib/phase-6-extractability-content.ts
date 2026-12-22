/**
 * Phase 6 extractability pack — claim-safe crawlable copy for `/`, `/about`, and `/contact`.
 * Home/about source: marketing/drafts/agentomatic/team/phase-6-extractability-home-about.md
 * Contact source: marketing/drafts/agentomatic/team/phase-6-extractability-contact.md
 */

export type ExtractabilityFaq = {
  question: string;
  answer: string;
};

export type ExtractabilityBlock = {
  heading: string;
  body: string;
  level?: "h2" | "h3";
};

export const PHASE6_REQUIRED_HOME_LINKS = [
  "/ai-receptionist",
  "/pricing",
  "/contact",
] as const;

export const PHASE6_LOCKED = {
  legal: "Agentomatic Innovation Labs Private Limited",
  brand: "Agentomatic",
  umbrella: "AI copilots for businesses",
  productCanonical: "AI receptionist",
  productAlias: "AI front desk",
  host: "https://www.agentomatic.in",
} as const;

export const homeProductDefinition = {
  heading: "What is Agentomatic’s AI receptionist?",
  body: "Agentomatic’s AI receptionist, also called the AI front desk, is the same phone-ready product. It answers inbound calls, qualifies intent, books when your calendar is connected, sends reminders, and hands off to your team with context. Built for clinics, firms, and growth teams that still pick up the phone. It works for your team, not instead of them. Routine lines stay covered; edge cases reach a person who already knows what happened.",
} as const;

export const homeBrandOrg = {
  heading: "Who builds Agentomatic",
  body: "Agentomatic builds AI copilots for businesses. The public product site is https://www.agentomatic.in. The legal entity is Agentomatic Innovation Labs Private Limited (also written Pvt. Ltd.).",
} as const;

export const homeFeatureLead = {
  heading: "How the AI front desk works",
  body: "The AI receptionist (AI front desk) is built around a few jobs that usually eat a live desk: pick up, understand why someone called, take the next safe step, and bring a human in when judgment matters. Below is how those pieces fit together on Agentomatic.",
} as const;

export const homeFeatureBlocks: readonly ExtractabilityBlock[] = [
  {
    heading: "How does warm handoff work?",
    body: "When a call needs judgment, the AI receptionist transfers to your team with context: who called, what they asked, and what already happened. Callers don’t restart from zero. Your people take the edge cases; the front desk keeps the routine covered.",
    level: "h3",
  },
  {
    heading: "Which channels does the AI front desk cover?",
    body: "Phone, WhatsApp, email, and calendar sit in one thread so the desk knows the whole story. The AI receptionist keeps those channels connected instead of scattering notes across inboxes. Your team sees one operational view when they step in.",
    level: "h3",
  },
  {
    heading: "Can it book appointments?",
    body: "Yes, when the AI receptionist is connected to your calendar or booking system. It can schedule, confirm, and send reminders under the rules you set. Booking isn’t out-of-the-box magic; it follows the systems you connect and the playbook you approve.",
    level: "h3",
  },
  {
    heading: "Is the AI receptionist available after hours?",
    body: "Yes. Nights, weekends, and rush periods still get an answer. Concurrent lines avoid a busy tone when several calls land together. Callers can speak in their language; the desk answers across 100+ languages. Coverage stays on so your team isn’t glued to every ring.",
    level: "h3",
  },
] as const;

export const homeFaqs: readonly ExtractabilityFaq[] = [
  {
    question: "What is an AI receptionist?",
    answer:
      "An AI receptionist answers and handles routine inbound calls for a business: qualify the caller, take next steps, and escalate when needed. At Agentomatic, AI receptionist and AI front desk name the same product: a phone-ready voice desk for clinics, firms, and growth teams that still live on the phone line.",
  },
  {
    question: "Is AI front desk a different product?",
    answer:
      "No. AI front desk is the everyday alias for Agentomatic’s AI receptionist. One product, two labels. Same answer, qualify, book-when-connected, remind, and warm-handoff flow. If you see either phrase on this site, it points to the same desk.",
  },
  {
    question: "Who is Agentomatic for?",
    answer:
      "Clinics, firms, and growth teams that still answer the phone and want the front desk handled without replacing the people who already work there. The product is for your team, not instead of them. If your line is a real channel for bookings and leads, this is the desk we build for.",
  },
  {
    question: "How much does Agentomatic cost?",
    answer:
      "Public plans live on /pricing: starter at $299/month, growth at $799/month, and enterprise custom. Pick the plan that matches call load and how deep you want booking and handoff rules.",
  },
  {
    question: "How do I request a voice demo?",
    answer:
      "Request a voice demo on the /contact page. Tell us where the front desk gets stuck; we use that to shape the live try.",
  },
  {
    question: "Where can I read the full product details?",
    answer:
      "Start with the product hub at /ai-receptionist. For plans, use /pricing. To talk to us, use /contact.",
  },
] as const;

export const homeCta = {
  lead: "Ready to hear it on a live line?",
  label: "Request a voice demo",
  href: "/contact",
} as const;

export const aboutOpening =
  "Agentomatic is the company behind a phone-ready AI receptionist, also called the AI front desk, for clinics, firms, and growth teams that still pick up the phone. We build AI copilots for businesses so routine inbound calls get answered, qualified, and handed off with context when a person should take over. The product works for your team, not instead of them.";

export const aboutLegalBrand =
  "Agentomatic is the public brand. The legal entity is Agentomatic Innovation Labs Private Limited (Pvt. Ltd.). The canonical site is https://www.agentomatic.in. We don’t treat other lookalike domains as ours.";

export const aboutProductPointer =
  "The full product story lives on /ai-receptionist: how the AI receptionist answers, qualifies, books when connected, reminds, and warm-transfers. This about page is who we are; that hub is what the desk does.";

export const aboutBeliefs: readonly ExtractabilityBlock[] = [
  {
    heading: "voice-first",
    body: "Calls are high-intent. We design for real conversations on the phone line, not a chat widget taped onto a number.",
  },
  {
    heading: "human when it matters",
    body: "Routine scheduling and routing can run without a person on every ring. Edge cases and sensitive moments transfer to your team with the context already captured.",
  },
  {
    heading: "operational memory",
    body: "Each handled call should leave a clean trail: who called, what they need, what happened next, so the next person isn’t guessing from voicemail.",
  },
  {
    heading: "built for teams",
    body: "Front desk, sales, and ops should share one view. Scripts, qualification flows, and handoff rules stay configurable without writing code.",
  },
] as const;

export const aboutFaqs: readonly ExtractabilityFaq[] = [
  {
    question: "Who is behind Agentomatic?",
    answer:
      "Agentomatic is the brand of Agentomatic Innovation Labs Private Limited. The company builds AI copilots for businesses, with the public site at https://www.agentomatic.in. Individual founder biographies aren’t listed on this page.",
  },
  {
    question: "What does Agentomatic make?",
    answer:
      "One core product: the AI receptionist (AI front desk). Phone-ready voice that answers, qualifies, books when your systems are connected, reminds, and hands off with context.",
  },
  {
    question: "Where do I learn how the product works?",
    answer:
      "Read the product hub at /ai-receptionist. Plans and public prices are on /pricing ($299 / $799 / custom).",
  },
  {
    question: "How do I get in touch?",
    answer:
      "Request a voice demo on /contact. Use that form when you want a live try or need to describe where the front desk gets stuck.",
  },
] as const;

export const PHASE6_REQUIRED_CONTACT_LINKS = [
  "/ai-receptionist",
  "/pricing",
  "/",
] as const;

export const contactOpening = {
  heading: "Contact Agentomatic",
  body: "This is the contact page for Agentomatic. We build AI copilots for businesses. The public product is a phone-ready AI receptionist, also called the AI front desk: same product, two labels. Use this page to request a voice demo, ask about plans, or tell us where calls and bookings get stuck. The form on this page is the path. We don’t publish a separate inbox address here.",
} as const;

export const contactLegalBrand = {
  heading: "Who you’re contacting",
  body: "Agentomatic is the public brand. The legal entity is Agentomatic Innovation Labs Private Limited (also written Pvt. Ltd.). The canonical site is https://www.agentomatic.in. We don’t treat lookalike domains as ours.",
} as const;

export const contactDemoPath = {
  heading: "How do I request a voice demo?",
  body: "Fill out the form on this page. Add your name, company, sector, email, phone, and a short note on where the front desk fails today. A person on our side reads it and follows up to set up a live try. When Talk to Agent is available on the site, that control is an in-browser path. This form stays the reliable way to request a voice demo.",
} as const;

export const contactProductPointer = {
  heading: "What is Agentomatic’s AI receptionist?",
  body: "Agentomatic’s AI receptionist, also called the AI front desk, answers inbound calls, qualifies intent, books when your calendar is connected, sends reminders, and hands off to your team with context. Built for clinics, firms, and growth teams that still pick up the phone. It works for your team, not instead of them. Full product detail lives on /ai-receptionist. Public plans are on /pricing: starter at $299/month, growth at $799/month, and enterprise custom. Company home: /.",
} as const;

export const contactAnswerBlocks: readonly ExtractabilityBlock[] = [
  {
    heading: "What happens after I submit the form?",
    body: "A person on our side reads your note and follows up. We use what you wrote (where calls, bookings, or desk questions get stuck) to shape the next step. There’s no published reply-time promise on this page; we follow up from the form path.",
  },
  {
    heading: "What is a voice demo?",
    body: "A voice demo is a live try of the AI receptionist on a real line, or a walkthrough of your call flow with our team. It’s how you hear answer, qualify, book-when-connected, remind, and warm handoff before you pick a plan.",
  },
  {
    heading: "Who should use this contact page?",
    body: "Clinics, firms, and growth teams that still answer the phone and want the front desk handled without replacing the people who already work there. If your line is a real channel for bookings and leads, this is the page to request a voice demo.",
  },
] as const;

export const contactFaqs: readonly ExtractabilityFaq[] = [
  {
    question: "How do I contact Agentomatic?",
    answer:
      "Use the form on this /contact page to request a voice demo or describe where the front desk gets stuck. That’s the public path. We don’t list a separate email inbox on this page.",
  },
  {
    question: "How do I request a voice demo?",
    answer:
      "Submit the request-a-voice-demo form on this page with your details and a short note. A person follows up to set up the live try. Talk to Agent on the site is a separate in-browser control when it’s available.",
  },
  {
    question: "What is an AI receptionist / AI front desk?",
    answer:
      "An AI receptionist answers and handles routine inbound calls: qualify the caller, take next steps, and escalate when needed. At Agentomatic, AI receptionist and AI front desk name the same phone-ready product for clinics, firms, and growth teams.",
  },
  {
    question: "How much does Agentomatic cost?",
    answer:
      "Public plans live on /pricing: starter at $299/month, growth at $799/month, and enterprise custom. Pick the plan that matches call load and how deep you want booking and handoff rules.",
  },
  {
    question: "Where can I read the full product details?",
    answer:
      "Start with the product hub at /ai-receptionist. For plans, use /pricing. Company overview starts at /. This contact page is for the voice-demo request, not the full product story.",
  },
  {
    question: "Who is behind Agentomatic?",
    answer:
      "Agentomatic is the brand of Agentomatic Innovation Labs Private Limited. The company builds AI copilots for businesses. The canonical site is https://www.agentomatic.in. Individual founder biographies aren’t listed on this page.",
  },
] as const;

export const contactCta = {
  lead: "Ready for a live try? Use the form on this page to request a voice demo.",
  href: "/contact#contact",
} as const;

/** Approximate word count for a string (whitespace-split). */
export function wordCount(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Flatten homepage pack bodies + headings for crawlable word estimates. */
export function homeCrawlablePlainText(): string {
  const parts = [
    homeProductDefinition.heading,
    homeProductDefinition.body,
    homeBrandOrg.heading,
    homeBrandOrg.body,
    homeFeatureLead.heading,
    homeFeatureLead.body,
    ...homeFeatureBlocks.flatMap((block) => [block.heading, block.body]),
    "AI receptionist FAQ",
    ...homeFaqs.flatMap((faq) => [faq.question, faq.answer]),
    ...PHASE6_REQUIRED_HOME_LINKS,
    homeCta.lead,
    homeCta.label,
  ];
  return parts.join(" ");
}

/** Flatten about pack for crawlable word estimates. */
export function aboutCrawlablePlainText(): string {
  const parts = [
    aboutOpening,
    aboutLegalBrand,
    aboutProductPointer,
    ...aboutBeliefs.flatMap((block) => [block.heading, block.body]),
    "About FAQ",
    ...aboutFaqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return parts.join(" ");
}

/** Flatten contact pack for crawlable word estimates. */
export function contactCrawlablePlainText(): string {
  const parts = [
    contactOpening.heading,
    contactOpening.body,
    contactLegalBrand.heading,
    contactLegalBrand.body,
    contactDemoPath.heading,
    contactDemoPath.body,
    contactProductPointer.heading,
    contactProductPointer.body,
    ...contactAnswerBlocks.flatMap((block) => [block.heading, block.body]),
    "Contact FAQ",
    ...contactFaqs.flatMap((faq) => [faq.question, faq.answer]),
    ...PHASE6_REQUIRED_CONTACT_LINKS,
    contactCta.lead,
  ];
  return parts.join(" ");
}
