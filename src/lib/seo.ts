import type { Metadata } from "next";

import { CONTACT_PHONE_E164, LEGAL_ENTITY } from "./site-contact.ts";

/** Canonical production origin — always `.in` (never `.com`). */
export const DEFAULT_SITE_URL = "https://www.agentomatic.in";

export const SITE_NAME = "agentomatic";

export const DEFAULT_TITLE = "agentomatic — ai frontdesk";

export const DEFAULT_DESCRIPTION =
  "Streamline your front desk with AI — routine calls handled automatically, warm human transfer when it matters. Phone, WhatsApp, email, and calendar in one place.";

export const STATIC_ROUTES = [
  "/",
  "/solutions",
  "/about",
  "/pricing",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/editorial-policy",
] as const;

/**
 * File-stable lastmod per static route (ISO date). Bump a value when that
 * route’s public content ships. Never use `new Date()` at sitemap generate time.
 */
export const STATIC_ROUTE_LASTMOD = {
  "/": "2026-12-13",
  "/solutions": "2026-08-12",
  "/about": "2026-12-13",
  "/pricing": "2026-12-13",
  "/blog": "2026-12-17",
  "/contact": "2026-12-13",
  "/privacy": "2026-09-11",
  "/terms": "2026-09-11",
  "/editorial-policy": "2026-12-17",
} as const satisfies Record<(typeof STATIC_ROUTES)[number], string>;

const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
} as const;

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
  const normalized = raw.endsWith("/") ? raw.slice(0, -1) : raw;
  return new URL(normalized);
}

/** Origin without trailing slash — safe for `${origin}/path` joins. */
export function getSiteOrigin(): string {
  // Never use URL.href/toString() here — those include a trailing slash and
  // produce broken joins like `https://www.agentomatic.in//icon`.
  return getSiteUrl().origin.replace(/\/$/, "");
}

/**
 * Absolute canonical URL for a site path.
 * Homepage `/` keeps the trailing slash; every other path is origin + path with
 * no trailing slash. Emit this string (not a relative `/`) so Next 16
 * metadataBase composition cannot drop the homepage slash.
 */
export function canonicalUrl(path: string): string {
  const origin = getSiteOrigin();
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  const pathname = withSlash.replace(/\/+$/, "") || "/";

  if (pathname === "/") {
    return `${origin}/`;
  }

  return `${origin}${pathname}`;
}

type PageMetadataOptions = {
  title: string;
  description?: string;
  path: string;
  openGraph?: Metadata["openGraph"];
  twitterImages?: string[];
  robots?: Metadata["robots"];
};

/**
 * Ensure a document title ends with ` — agentomatic` exactly once.
 * Strips a trailing `|` / `—` / `–` / `- agentomatic` (any case) before append
 * so Sanity seoTitle values that already include the brand do not double up.
 */
export function withBrandTitle(title: string): string {
  const brandSuffix = /\s*[|—–-]\s*agentomatic\s*$/i;
  let base = title.trim();
  while (brandSuffix.test(base)) {
    base = base.replace(brandSuffix, "").trim();
  }
  return `${base} — ${SITE_NAME}`;
}

export function pageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  openGraph,
  twitterImages,
  robots,
}: PageMetadataOptions): Metadata {
  const images = twitterImages ?? [DEFAULT_OG_IMAGE.url];
  const url = canonicalUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
    ...(robots ? { robots } : {}),
  };
}

export const rootMetadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: DEFAULT_TITLE,
    template: "%s",
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: canonicalUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: canonicalUrl("/"),
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export function organizationJsonLd() {
  const origin = getSiteOrigin();
  const url = canonicalUrl("/");

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: LEGAL_ENTITY,
    url,
    description: DEFAULT_DESCRIPTION,
    logo: `${origin}/icon`,
    sameAs: [
      "https://www.facebook.com/688287001043344",
      "https://www.instagram.com/agentomatic/",
      "https://www.linkedin.com/company/agentomatic",
    ],
    ...(CONTACT_PHONE_E164 ? { telephone: CONTACT_PHONE_E164 } : {}),
  };
}

export function websiteJsonLd() {
  const url = canonicalUrl("/");

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url,
    description: DEFAULT_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url,
    },
  };
}

export function articleJsonLd({
  title,
  description,
  slug,
  publishedAt,
  dateModified,
  authorName,
  imageUrl,
}: {
  title: string;
  description?: string;
  slug: string;
  publishedAt: string;
  dateModified?: string;
  authorName?: string;
  imageUrl?: string;
}) {
  const origin = getSiteOrigin();
  const url = canonicalUrl(`/blog/${slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: dateModified ?? publishedAt,
    url,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    ...(authorName
      ? {
          author: {
            "@type": "Person",
            name: authorName,
          },
        }
      : {}),
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: canonicalUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: `${origin}/icon`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export type FaqPageItem = {
  question: string;
  answer: string;
};

/**
 * FAQPage JSON-LD for pages that already expose matching FAQ HTML.
 * Pass plain-text answers (no markup). Only emit when FAQ HTML is on the page.
 */
export function faqPageJsonLd(faqs: readonly FaqPageItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

/**
 * BreadcrumbList JSON-LD. Pass items that match visible nav/URL hierarchy.
 * Homepage callers should omit emission (see breadcrumbItemsForPath).
 */
export function breadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

/**
 * Derive breadcrumb items for a public path.
 * - Homepage `/`: null (omit)
 * - Industries spoke: Home → Industries → {Spoke}
 * - `/industries`: Home → Industries
 * - Blog post: Home → Shop Talk → {Post}
 * - `/blog`: Home → Shop Talk
 * - Features / other: Home → {Current}
 */
export function breadcrumbItemsForPath(
  path: string,
  currentName: string
): BreadcrumbItem[] | null {
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  const pathname = withSlash.replace(/\/+$/, "") || "/";

  if (pathname === "/") {
    return null;
  }

  if (pathname === "/blog") {
    return [
      { name: "Home", path: "/" },
      { name: "Shop Talk", path: "/blog" },
    ];
  }

  if (pathname.startsWith("/blog/")) {
    return [
      { name: "Home", path: "/" },
      { name: "Shop Talk", path: "/blog" },
      { name: currentName, path: pathname },
    ];
  }

  if (pathname === "/industries") {
    return [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ];
  }

  if (pathname.startsWith("/industries/")) {
    return [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
      { name: currentName, path: pathname },
    ];
  }

  return [
    { name: "Home", path: "/" },
    { name: currentName, path: pathname },
  ];
}

/** Paths that emit SoftwareApplication JSON-LD (product hub + pricing). */
export const SOFTWARE_APPLICATION_SCHEMA_PATHS = [
  "/ai-receptionist",
  "/pricing",
] as const;

/**
 * Claim-safe SoftwareApplication JSON-LD for the AI receptionist product.
 * Offers mirror published /pricing tiers only. Never invent ratings or reviews.
 */
export function softwareApplicationJsonLd() {
  const productUrl = canonicalUrl("/ai-receptionist");
  const pricingUrl = canonicalUrl("/pricing");

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AI receptionist",
    alternateName: "AI front desk",
    brand: {
      "@type": "Brand",
      name: "Agentomatic",
    },
    url: productUrl,
    offers: [
      {
        "@type": "Offer",
        name: "starter",
        price: "299",
        priceCurrency: "USD",
        url: pricingUrl,
      },
      {
        "@type": "Offer",
        name: "growth",
        price: "799",
        priceCurrency: "USD",
        url: pricingUrl,
      },
      {
        "@type": "Offer",
        name: "enterprise",
        description: "custom",
        url: pricingUrl,
      },
    ],
  };
}
