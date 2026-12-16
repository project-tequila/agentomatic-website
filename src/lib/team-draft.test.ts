import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import type { PortableTextBlock } from "@portabletext/types";

import {
  marketingDocumentId,
  parseTeamDraft,
  usageForMarketingPath,
  type ContentTableBlock,
  type MarketingBodyBlock,
} from "./team-draft.ts";

function isTextBlock(block: MarketingBodyBlock): block is PortableTextBlock {
  return block._type === "block";
}

const lawFirms = readFileSync(
  path.join(
    process.cwd(),
    "marketing/drafts/agentomatic/team/batch-1/law-firms.md"
  ),
  "utf8"
);

test("law firms draft becomes a marketing page payload", () => {
  const draft = parseTeamDraft(lawFirms);

  assert.equal(draft.title, "Law firms");
  assert.equal(draft.path, "/industries/law-firms");
  assert.equal(draft.seoTitle, "virtual receptionist for law firm intake | agentomatic");
  assert.equal(draft.h1, "a virtual receptionist for law firm intake, not legal advice");
  assert.equal(draft.seoDescription.includes("no legal advice"), true);
  assert.equal(draft.seoDescription.includes("characters"), false);

  const headings = draft.body.flatMap((block) => {
    if (!isTextBlock(block) || block.style !== "h2") {
      return [];
    }
    const child = block.children?.[0];
    return child && "text" in child && typeof child.text === "string" ? [child.text] : [];
  });
  assert.equal(headings.includes("when a person is needed: warm transfer or on-call alert"), true);
  assert.equal(headings.some((heading) => heading.includes("Internal-link")), false);

  const table = draft.body.find((block) => block._type === "contentTable") as ContentTableBlock;
  assert.ok(table);
  assert.equal(table.rows[0]?.cells[0], "call type");
  assert.equal(table.rows[1]?.cells[0], "new-client inquiry");

  const linked = draft.body.some((block) => {
    if (!isTextBlock(block) || !block.markDefs) {
      return false;
    }
    return block.markDefs.some((mark) => mark._type === "link" && mark.href === "/ai-receptionist");
  });
  assert.equal(linked, true);
  assert.equal(marketingDocumentId(draft.path), "marketingPage.industries.law-firms");
  assert.equal(usageForMarketingPath(draft.path), "full-page");
});

test("legal and home drafts do not replace the live body", () => {
  assert.equal(usageForMarketingPath("/"), "metadata-only");
  assert.equal(usageForMarketingPath("/privacy"), "metadata-only");
  assert.equal(usageForMarketingPath("/terms"), "metadata-only");
  assert.equal(usageForMarketingPath("/editorial-policy"), "metadata-only");
  assert.equal(usageForMarketingPath("/contact"), "contact");
  assert.equal(usageForMarketingPath("/blog"), "blog-index");
  assert.equal(usageForMarketingPath("/blog/the-hand-off-gap"), "blog-revision");
  assert.equal(marketingDocumentId("/"), "marketingPage.home");
});

test("blog revision drafts keep essay h2 sections through the closer", () => {
  const handOff = readFileSync(
    path.join(
      process.cwd(),
      "marketing/drafts/agentomatic/team/live-and-company/the-hand-off-gap.md"
    ),
    "utf8"
  );
  const draft = parseTeamDraft(handOff);

  assert.equal(draft.path, "/blog/the-hand-off-gap");
  assert.equal(draft.h1, "The Hand-off Gap");
  assert.equal(
    draft.seoTitle,
    "the hand-off gap: first telling doesn't travel | agentomatic"
  );

  const headings = draft.body.flatMap((block) => {
    if (!isTextBlock(block) || block.style !== "h2") {
      return [];
    }
    const child = block.children?.[0];
    return child && "text" in child && typeof child.text === "string" ? [child.text] : [];
  });
  assert.equal(headings.includes("What Invisible Labour And The Interruption Tax Don't Cover"), true);
  assert.equal(headings.includes("The Second Telling"), true);
  assert.equal(headings.some((heading) => heading.includes("Internal-link")), false);

  const linkedWarmTransfer = draft.body.some((block) => {
    if (!isTextBlock(block) || !block.markDefs) {
      return false;
    }
    return block.markDefs.some(
      (mark) => mark._type === "link" && mark.href === "/warm-transfer"
    );
  });
  assert.equal(linkedWarmTransfer, true);
  assert.ok(draft.body.length > 20);
});
