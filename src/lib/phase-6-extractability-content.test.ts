import assert from "node:assert/strict";
import { test } from "node:test";

import {
  PHASE6_LOCKED,
  PHASE6_REQUIRED_CONTACT_LINKS,
  PHASE6_REQUIRED_HOME_LINKS,
  aboutCrawlablePlainText,
  aboutFaqs,
  aboutOpening,
  contactCrawlablePlainText,
  contactFaqs,
  contactOpening,
  homeCrawlablePlainText,
  homeFaqs,
  homeProductDefinition,
  wordCount,
} from "./phase-6-extractability-content.ts";

test("homepage pack meets Phase 6 extractability floor (~500 words, ≥5 FAQ)", () => {
  const text = homeCrawlablePlainText();
  assert.ok(wordCount(text) >= 500, `expected ≥500 words, got ${wordCount(text)}`);
  assert.ok(homeFaqs.length >= 5, `expected ≥5 FAQ, got ${homeFaqs.length}`);
});

test("homepage pack uses the 100+ language claim", () => {
  const text = homeCrawlablePlainText();
  assert.match(text, /100\+ languages/);
  assert.doesNotMatch(text, /17\+ languages/);
});

test("homepage pack defines AI receptionist with AI front desk alias", () => {
  const body = homeProductDefinition.body;
  assert.match(body, /AI receptionist/i);
  assert.match(body, /AI front desk/i);
  assert.match(body, /same phone-ready product/i);
});

test("homepage pack includes locked brand, umbrella, legal, and required links", () => {
  const text = homeCrawlablePlainText();
  assert.match(text, new RegExp(PHASE6_LOCKED.legal));
  assert.match(text, new RegExp(PHASE6_LOCKED.umbrella));
  assert.match(text, new RegExp(PHASE6_LOCKED.brand));
  for (const href of PHASE6_REQUIRED_HOME_LINKS) {
    assert.ok(text.includes(href), `missing required link ${href}`);
  }
});

test("about pack meets Phase 6 extractability floor (~300 words, ≥3 FAQ)", () => {
  const text = aboutCrawlablePlainText();
  assert.ok(wordCount(text) >= 300, `expected ≥300 words, got ${wordCount(text)}`);
  assert.ok(aboutFaqs.length >= 3, `expected ≥3 FAQ, got ${aboutFaqs.length}`);
});

test("about pack opens with entity-rich dual-label product and locked legal", () => {
  assert.match(aboutOpening, /AI receptionist/i);
  assert.match(aboutOpening, /AI front desk/i);
  assert.match(aboutOpening, /AI copilots for businesses/i);
  const text = aboutCrawlablePlainText();
  assert.match(text, new RegExp(PHASE6_LOCKED.legal));
  assert.match(text, /www\.agentomatic\.in/);
  assert.doesNotMatch(text, /"@type"\s*:\s*"Person"/);
  assert.doesNotMatch(aboutOpening, /\bCEO\b|\bfounder\b/i);
});

test("contact pack meets Phase 6 extractability floor (~300 words, ≥3 FAQ)", () => {
  const text = contactCrawlablePlainText();
  assert.ok(wordCount(text) >= 300, `expected ≥300 words, got ${wordCount(text)}`);
  assert.ok(contactFaqs.length >= 3, `expected ≥3 FAQ, got ${contactFaqs.length}`);
});

test("contact pack dual-labels product and keeps locked entities", () => {
  assert.match(contactOpening.body, /AI receptionist/i);
  assert.match(contactOpening.body, /AI front desk/i);
  assert.match(contactOpening.body, /same product, two labels/i);
  const text = contactCrawlablePlainText();
  assert.match(text, new RegExp(PHASE6_LOCKED.legal));
  assert.match(text, new RegExp(PHASE6_LOCKED.umbrella));
  assert.match(text, /www\.agentomatic\.in/);
  for (const href of PHASE6_REQUIRED_CONTACT_LINKS) {
    assert.ok(text.includes(href), `missing required link ${href}`);
  }
  assert.doesNotMatch(contactOpening.body, /\bCEO\b|\bfounder biography\b/i);
});
