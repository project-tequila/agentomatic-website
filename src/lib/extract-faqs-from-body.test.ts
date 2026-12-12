import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import type { PortableTextBlock } from "@portabletext/types";

import { extractFaqsFromPortableText } from "./extract-faqs-from-body.ts";
import { parseTeamDraft, type MarketingBodyBlock } from "./team-draft.ts";

let key = 0;
function nextKey() {
  key += 1;
  return `k${key}`;
}

function span(text: string, marks: string[] = []) {
  return { _type: "span" as const, _key: nextKey(), text, marks };
}

function block(
  style: "normal" | "h2" | "h3",
  children: ReturnType<typeof span>[],
  markDefs: Array<{ _key: string; _type: string; href?: string }> = []
): PortableTextBlock {
  return {
    _type: "block",
    _key: nextKey(),
    style,
    markDefs,
    children,
  };
}

test("extractFaqsFromPortableText returns empty when no FAQ h2", () => {
  const body = [
    block("h2", [span("what it does")]),
    block("normal", [span("routine calls handled.")]),
  ];
  assert.deepEqual(extractFaqsFromPortableText(body), []);
});

test("extractFaqsFromPortableText splits leading strong question from answer (live HTML shape)", () => {
  const body = [
    block("h2", [span("FAQ")]),
    block("normal", [
      span("what is an AI receptionist?", ["strong"]),
      span(" it's a phone-ready voice that answers the line."),
    ]),
    block("normal", [
      span("how does pricing work?", ["strong"]),
      span(" official plans live on "),
      span("pricing", ["link"]),
      span("."),
    ]),
    block("h2", [span("hear it answer")]),
    block("normal", [span("request voice demo.")]),
  ];

  const faqs = extractFaqsFromPortableText(body);
  assert.equal(faqs.length, 2);
  assert.equal(faqs[0]?.question, "what is an AI receptionist?");
  assert.equal(faqs[0]?.answer, "it's a phone-ready voice that answers the line.");
  assert.equal(faqs[1]?.question, "how does pricing work?");
  assert.equal(faqs[1]?.answer, "official plans live on pricing.");
});

test("extractFaqsFromPortableText accepts FAQ heading case-insensitively", () => {
  const body = [
    block("h2", [span("faq")]),
    block("normal", [
      span("is there a free trial?", ["strong"]),
      span(" yes. sign up in the app."),
    ]),
  ];
  assert.equal(extractFaqsFromPortableText(body).length, 1);
});

test("extractFaqsFromPortableText supports h3 question + following answer paragraphs", () => {
  const body = [
    block("h2", [span("FAQ")]),
    block("h3", [span("what is a warm transfer?")]),
    block("normal", [span("the call is passed with the summary attached.")]),
    block("normal", [span("the business can also leave a context summary.")]),
    block("h3", [span("how is it different from a cold transfer?")]),
    block("normal", [span("cold transfer drops context.")]),
  ];

  const faqs = extractFaqsFromPortableText(body);
  assert.equal(faqs.length, 2);
  assert.equal(faqs[0]?.question, "what is a warm transfer?");
  assert.equal(
    faqs[0]?.answer,
    "the call is passed with the summary attached. the business can also leave a context summary."
  );
  assert.equal(faqs[1]?.question, "how is it different from a cold transfer?");
  assert.equal(faqs[1]?.answer, "cold transfer drops context.");
});

test("extractFaqsFromPortableText splits all-strong Q+A paragraphs on first ?", () => {
  const body = [
    block("h2", [span("FAQ")]),
    block("normal", [
      span("can it book appointments? yes, when the request is scheduled.", ["strong"]),
    ]),
  ];
  const faqs = extractFaqsFromPortableText(body);
  assert.equal(faqs.length, 1);
  assert.equal(faqs[0]?.question, "can it book appointments?");
  assert.equal(faqs[0]?.answer, "yes, when the request is scheduled.");
});

test("extractFaqsFromPortableText skips pages with FAQ heading but no Q&A pairs", () => {
  const body = [
    block("h2", [span("FAQ")]),
    block("normal", [span("see the sections above for details.")]),
  ];
  assert.deepEqual(extractFaqsFromPortableText(body), []);
});

test("team drafts with FAQ sections yield extractable Q&A for priority hubs", () => {
  const draftsRoot = path.join(process.cwd(), "marketing/drafts/agentomatic/team");
  const priority = [
    "batch-1/ai-receptionist.md",
    "batch-1/pricing.md",
    "batch-1/warm-transfer.md",
  ];

  for (const rel of priority) {
    const md = readFileSync(path.join(draftsRoot, rel), "utf8");
    const draft = parseTeamDraft(md);
    const faqs = extractFaqsFromPortableText(draft.body as MarketingBodyBlock[]);
    assert.ok(faqs.length >= 1, `${rel} should yield ≥1 FAQ, got ${faqs.length}`);
    for (const faq of faqs) {
      assert.ok(faq.question.endsWith("?"), `${rel} question should end with ?: ${faq.question}`);
      assert.ok(faq.answer.length > 0, `${rel} answer empty for ${faq.question}`);
    }
  }
});

test("solutions draft (no FAQ) yields empty extract", () => {
  const solutionsPath = path.join(
    process.cwd(),
    "marketing/drafts/agentomatic/team/batch-1/solutions.md"
  );
  let md: string;
  try {
    md = readFileSync(solutionsPath, "utf8");
  } catch {
    // Fallback: synthetic body with no FAQ
    assert.deepEqual(
      extractFaqsFromPortableText([
        block("h2", [span("capabilities")]),
        block("normal", [span("a list of product capabilities.")]),
      ]),
      []
    );
    return;
  }
  const draft = parseTeamDraft(md);
  assert.deepEqual(extractFaqsFromPortableText(draft.body as MarketingBodyBlock[]), []);
});
