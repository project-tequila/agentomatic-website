import assert from "node:assert/strict";
import { test } from "node:test";

import {
  articleJsonLd,
  canonicalUrl,
  faqPageJsonLd,
  organizationJsonLd,
  pageMetadata,
  rootMetadata,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "./seo.ts";

const HOMEPAGE = "https://www.agentomatic.in/";

test("canonicalUrl('/') is the homepage with a trailing slash", () => {
  assert.equal(canonicalUrl("/"), HOMEPAGE);
});

test("canonicalUrl strips trailing slashes on non-home paths", () => {
  assert.equal(canonicalUrl("/solutions"), "https://www.agentomatic.in/solutions");
  assert.equal(canonicalUrl("/solutions/"), "https://www.agentomatic.in/solutions");
  assert.equal(canonicalUrl("/blog/hello-world"), "https://www.agentomatic.in/blog/hello-world");
});

test("organizationJsonLd().url matches the homepage canonical character-for-character", () => {
  assert.equal(organizationJsonLd().url, canonicalUrl("/"));
  assert.equal(organizationJsonLd().url, HOMEPAGE);
});

test("organizationJsonLd does not expose a contact email", () => {
  assert.equal("email" in organizationJsonLd(), false);
});

test("organizationJsonLd().sameAs is the founder-approved Facebook, Instagram, LinkedIn trio", () => {
  const { sameAs } = organizationJsonLd();
  assert.deepEqual(sameAs, [
    "https://www.facebook.com/688287001043344",
    "https://www.instagram.com/agentomatic/",
    "https://www.linkedin.com/company/agentomatic",
  ]);
  assert.equal(sameAs.length, 3);
});

test("websiteJsonLd().url matches the homepage canonical character-for-character", () => {
  assert.equal(websiteJsonLd().url, canonicalUrl("/"));
  assert.equal(websiteJsonLd().url, HOMEPAGE);
  assert.equal(websiteJsonLd().publisher.url, HOMEPAGE);
});

test("pageMetadata and rootMetadata emit absolute homepage canonicals", () => {
  const home = pageMetadata({ title: "home", path: "/" });
  assert.equal(home.alternates?.canonical, HOMEPAGE);
  assert.equal(home.openGraph?.url, HOMEPAGE);

  assert.equal(rootMetadata.alternates?.canonical, HOMEPAGE);
  assert.equal(rootMetadata.openGraph?.url, HOMEPAGE);
});

test("articleJsonLd dateModified falls back to publishedAt then prefers _updatedAt", () => {
  const publishedAt = "2026-01-15T00:00:00.000Z";
  const updatedAt = "2026-08-01T12:00:00.000Z";

  const withoutUpdate = articleJsonLd({
    title: "note",
    slug: "note",
    publishedAt,
  });
  assert.equal(withoutUpdate.dateModified, publishedAt);
  assert.equal(withoutUpdate.url, "https://www.agentomatic.in/blog/note");

  const withUpdate = articleJsonLd({
    title: "note",
    slug: "note",
    publishedAt,
    dateModified: updatedAt,
  });
  assert.equal(withUpdate.dateModified, updatedAt);
});

test("faqPageJsonLd emits FAQPage with Question/Answer entities", () => {
  const data = faqPageJsonLd([
    { question: "What is an AI receptionist?", answer: "A phone-ready desk for inbound calls." },
    { question: "Is AI front desk different?", answer: "No. Same product, alias label." },
  ]);

  assert.equal(data["@context"], "https://schema.org");
  assert.equal(data["@type"], "FAQPage");
  assert.equal(data.mainEntity.length, 2);
  assert.equal(data.mainEntity[0]?.["@type"], "Question");
  assert.equal(data.mainEntity[0]?.name, "What is an AI receptionist?");
  assert.equal(data.mainEntity[0]?.acceptedAnswer["@type"], "Answer");
  assert.equal(
    data.mainEntity[0]?.acceptedAnswer.text,
    "A phone-ready desk for inbound calls."
  );
});

test("organizationJsonLd sameAs is preserved (FAQ work must not strip it)", () => {
  assert.equal(organizationJsonLd().sameAs.length, 3);
});

test("softwareApplicationJsonLd emits claim-safe SoftwareApplication with published offers only", () => {
  const data = softwareApplicationJsonLd();

  assert.equal(data["@context"], "https://schema.org");
  assert.equal(data["@type"], "SoftwareApplication");
  assert.equal(data.name, "AI receptionist");
  assert.equal(data.alternateName, "AI front desk");
  assert.equal(data.brand.name, "Agentomatic");
  assert.equal(data.brand["@type"], "Brand");
  assert.equal(data.url, "https://www.agentomatic.in/ai-receptionist");

  assert.equal(data.offers.length, 3);

  const [starter, growth, enterprise] = data.offers;
  assert.equal(starter?.["@type"], "Offer");
  assert.equal(starter?.name, "starter");
  assert.equal(starter?.price, "299");
  assert.equal(starter?.priceCurrency, "USD");
  assert.equal(starter?.url, "https://www.agentomatic.in/pricing");

  assert.equal(growth?.["@type"], "Offer");
  assert.equal(growth?.name, "growth");
  assert.equal(growth?.price, "799");
  assert.equal(growth?.priceCurrency, "USD");
  assert.equal(growth?.url, "https://www.agentomatic.in/pricing");

  assert.equal(enterprise?.["@type"], "Offer");
  assert.equal(enterprise?.name, "enterprise");
  assert.equal(enterprise?.description, "custom");
  assert.equal("price" in (enterprise ?? {}), false);
  assert.equal(enterprise?.url, "https://www.agentomatic.in/pricing");

  assert.equal("aggregateRating" in data, false);
  assert.equal("review" in data, false);
  assert.equal("aggregateRating" in (starter ?? {}), false);
});

test("organizationJsonLd sameAs is preserved (product schema work must not strip it)", () => {
  const before = organizationJsonLd().sameAs;
  softwareApplicationJsonLd();
  assert.deepEqual(organizationJsonLd().sameAs, before);
  assert.equal(organizationJsonLd().sameAs.length, 3);
});
