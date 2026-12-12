import type { PortableTextBlock, TypedObject } from "@portabletext/types";

import type { FaqPageItem } from "./seo.ts";

type SpanChild = {
  _type?: string;
  text?: string;
  marks?: string[];
};

function isBlock(value: TypedObject): value is PortableTextBlock {
  return value._type === "block";
}

function blockPlainText(block: PortableTextBlock): string {
  const children = Array.isArray(block.children) ? block.children : [];
  return children
    .map((child) => {
      const span = child as SpanChild;
      return typeof span.text === "string" ? span.text : "";
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function isFaqHeading(text: string): boolean {
  const normalized = text.trim().toLowerCase();
  return normalized === "faq" || /\bfaq$/.test(normalized);
}

function splitAllStrongQa(text: string): FaqPageItem | null {
  const qIdx = text.indexOf("?");
  if (qIdx === -1) return null;
  const question = text.slice(0, qIdx + 1).trim();
  const answer = text.slice(qIdx + 1).trim();
  if (!question || !answer) return null;
  return { question, answer };
}

/**
 * Prefer live HTML shape: leading strong spans = question, remainder = answer.
 * If every span is strong (draft join artifact), split on the first "?".
 */
function faqFromStrongParagraph(block: PortableTextBlock): FaqPageItem | null {
  const children = (Array.isArray(block.children) ? block.children : []) as SpanChild[];
  const spans = children.filter((child) => child._type === "span" || typeof child.text === "string");
  if (!spans.length) return null;

  const questionParts: string[] = [];
  const answerParts: string[] = [];
  let inQuestion = true;
  let sawStrong = false;
  let sawNonStrong = false;

  for (const span of spans) {
    const text = typeof span.text === "string" ? span.text : "";
    const hasStrong = (span.marks ?? []).includes("strong");
    if (hasStrong) sawStrong = true;
    else if (text.trim()) sawNonStrong = true;

    if (inQuestion && hasStrong) {
      questionParts.push(text);
      continue;
    }
    inQuestion = false;
    answerParts.push(text);
  }

  if (!sawStrong) return null;

  if (sawStrong && !sawNonStrong) {
    return splitAllStrongQa(
      questionParts
        .join("")
        .replace(/\s+/g, " ")
        .trim()
    );
  }

  const question = questionParts.join("").replace(/\s+/g, " ").trim();
  const answer = answerParts.join("").replace(/\s+/g, " ").trim();
  if (!question || !answer) return null;
  return { question, answer };
}

/**
 * Extract FAQ Q&A pairs from marketing portable text.
 * Looks for an h2 whose text is FAQ (case-insensitive / ends with FAQ),
 * then reads either leading-strong paragraphs or h3 + answer paragraphs
 * until the next h2. Returns [] when nothing reliable is found.
 */
export function extractFaqsFromPortableText(
  body: readonly TypedObject[] | null | undefined
): FaqPageItem[] {
  if (!body?.length) return [];

  const faqs: FaqPageItem[] = [];
  let inFaq = false;
  let pendingH3Question: string | null = null;
  const pendingAnswers: string[] = [];

  const flushH3 = () => {
    if (!pendingH3Question) return;
    const answer = pendingAnswers.join(" ").replace(/\s+/g, " ").trim();
    if (answer) {
      faqs.push({ question: pendingH3Question, answer });
    }
    pendingH3Question = null;
    pendingAnswers.length = 0;
  };

  for (const item of body) {
    if (!isBlock(item)) {
      if (inFaq && pendingH3Question) {
        // Non-text blocks break an h3 answer stream without ending the FAQ section.
        continue;
      }
      continue;
    }

    const style = typeof item.style === "string" ? item.style : "normal";
    const text = blockPlainText(item);

    if (style === "h2") {
      flushH3();
      if (isFaqHeading(text)) {
        inFaq = true;
        continue;
      }
      if (inFaq) {
        break;
      }
      continue;
    }

    if (!inFaq || !text) continue;

    if (style === "h3") {
      flushH3();
      pendingH3Question = text;
      continue;
    }

    if (pendingH3Question) {
      pendingAnswers.push(text);
      continue;
    }

    const fromStrong = faqFromStrongParagraph(item);
    if (fromStrong) {
      faqs.push(fromStrong);
    }
  }

  flushH3();
  return faqs;
}
