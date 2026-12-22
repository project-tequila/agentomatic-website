import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  AUTHOR_EEAT,
  BLOG_INDEX,
  EDITORIAL_POLICY,
  blogIndexCrawlablePlainText,
  editorialPolicyCrawlablePlainText,
  formatAuthorByline,
  shouldShowAuthorEeatCard,
  wordCount,
} from "./phase-13-core-eeat-content.ts";
import { STATIC_ROUTE_LASTMOD, STATIC_ROUTES } from "./seo.ts";

test("editorial policy pack covers T05/T06 sections without inventing SLA or corrections log", () => {
  const text = editorialPolicyCrawlablePlainText();
  assert.ok(wordCount(text) >= 200, `expected ≥200 words, got ${wordCount(text)}`);
  for (const heading of EDITORIAL_POLICY.sectionHeadings) {
    assert.ok(text.includes(heading), `missing section ${heading}`);
  }
  assert.match(text, /pranay@agentomatic\.in/);
  assert.match(text, /Agentomatic Innovation Labs Pvt\. Ltd\./);
  assert.doesNotMatch(text, /\bSLA\b/i);
  assert.doesNotMatch(text, /corrections log page/i);
  assert.doesNotMatch(text, /"@type"\s*:\s*"Person"/);
});

test("editorial and blog packs use the 100+ language claim", () => {
  const editorial = editorialPolicyCrawlablePlainText();
  const blog = blogIndexCrawlablePlainText();
  assert.match(editorial, /100\+ languages/);
  assert.match(blog, /100\+ languages/);
  assert.doesNotMatch(editorial, /17\+ languages/);
  assert.doesNotMatch(blog, /17\+ languages/);
});

test("blog index pack meets Phase 13 lift floor (≥2 FAQ, editorial-policy link, founder byline)", () => {
  const text = blogIndexCrawlablePlainText();
  assert.ok(wordCount(text) >= 250, `expected ≥250 words, got ${wordCount(text)}`);
  assert.ok(BLOG_INDEX.faqs.length >= 2, `expected ≥2 FAQ, got ${BLOG_INDEX.faqs.length}`);
  assert.equal(BLOG_INDEX.faqs.length, 4);
  assert.match(text, /\/editorial-policy/);
  assert.match(text, /Pranay Mukherjee/);
  assert.match(text, /founder of Agentomatic Innovation Labs Pvt\. Ltd\./);
  assert.doesNotMatch(text, /"@type"\s*:\s*"Person"/);
});

test("author EEAT block is founder + legal entity only — no degrees or Person schema", () => {
  assert.equal(AUTHOR_EEAT.displayName, "Pranay Mukherjee");
  assert.match(AUTHOR_EEAT.bylineSuffix, /founder, Agentomatic Innovation Labs Pvt\. Ltd\./);
  assert.match(AUTHOR_EEAT.cardBody, /founder of Agentomatic Innovation Labs Pvt\. Ltd\./);
  assert.match(AUTHOR_EEAT.cardBody, /pranay@agentomatic\.in/);
  assert.doesNotMatch(AUTHOR_EEAT.cardBody, /\bPhD\b|\bMBA\b|\byears of experience\b/i);
  assert.doesNotMatch(AUTHOR_EEAT.cardBody, /"@type"\s*:\s*"Person"/);
  assert.equal(
    formatAuthorByline("Pranay Mukherjee"),
    "Pranay Mukherjee, founder, Agentomatic Innovation Labs Pvt. Ltd."
  );
  assert.equal(formatAuthorByline("Other Author"), "Other Author");
  assert.equal(formatAuthorByline(null), null);
  assert.equal(shouldShowAuthorEeatCard("Pranay Mukherjee"), true);
  assert.equal(shouldShowAuthorEeatCard("Other Author"), false);
});

test("STATIC_ROUTES includes /editorial-policy with lastmod", () => {
  assert.ok(
    (STATIC_ROUTES as readonly string[]).includes("/editorial-policy"),
    "STATIC_ROUTES missing /editorial-policy"
  );
  assert.equal(typeof STATIC_ROUTE_LASTMOD["/editorial-policy"], "string");
});

test("llms.txt pricing.md line has no when-shipped caveat", () => {
  const llms = readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8");
  const pricingMdLine = llms
    .split(/\r?\n/)
    .find((line) => line.includes("/pricing.md"));
  assert.ok(pricingMdLine, "missing pricing.md line");
  assert.doesNotMatch(pricingMdLine!, /when shipped/i);
  assert.match(
    pricingMdLine!,
    /structured plans for agents$/
  );
});
