import type { PortableTextBlock, TypedObject } from "@portabletext/types";

export type MarketingPageGroup =
  | "batch-1"
  | "batch-2"
  | "batch-3"
  | "features-and-guides"
  | "live-and-company";

export type MarketingPageUsage =
  | "full-page"
  | "metadata-only"
  | "contact"
  | "blog-index"
  | "blog-revision";

export interface ContentTableBlock extends TypedObject {
  _type: "contentTable";
  _key: string;
  rows: Array<{
    _key: string;
    _type: "tableRow";
    cells: string[];
  }>;
}

export type MarketingBodyBlock = PortableTextBlock | ContentTableBlock;

export interface ParsedTeamDraft {
  title: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  body: MarketingBodyBlock[];
}

interface MarkDef {
  _key: string;
  _type: "link";
  href: string;
  [key: string]: string;
}

interface Span {
  _type: "span";
  _key: string;
  text: string;
  marks: string[];
}

function usageForPath(path: string): MarketingPageUsage {
  if (
    path === "/" ||
    path === "/privacy" ||
    path === "/terms" ||
    path === "/editorial-policy"
  ) {
    return "metadata-only";
  }
  if (path === "/contact") {
    return "contact";
  }
  if (path === "/blog") {
    return "blog-index";
  }
  if (path.startsWith("/blog/")) {
    return "blog-revision";
  }
  return "full-page";
}

export function usageForMarketingPath(path: string): MarketingPageUsage {
  return usageForPath(path);
}

export function marketingDocumentId(path: string): string {
  if (path === "/") {
    return "marketingPage.home";
  }
  const suffix = path.replace(/^\//, "").replace(/\//g, ".");
  return `marketingPage.${suffix}`;
}

function stripCharacterCount(value: string): string {
  return value.replace(/\s*\(\d+\s+characters\)\s*$/i, "").trim();
}

function labeledValue(markdown: string, label: string): string {
  const match = markdown.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`));
  return match ? stripCharacterCount(match[1]) : "";
}

function draftPageCopy(markdown: string): string {
  const marker = "## Draft page copy";
  const start = markdown.indexOf(marker);
  if (start === -1) {
    return "";
  }
  const afterHeading = markdown.indexOf("\n", start);
  if (afterHeading === -1) {
    return "";
  }
  // Blog essays use ## H2s inside draft copy. End at known trailer sections,
  // not at the first nested ## heading.
  const endMarkers = [
    "\n## Internal-link checklist",
    "\n## Humanizer notes",
    "\n## Open questions",
  ];
  let end = -1;
  for (const endMarker of endMarkers) {
    const at = markdown.indexOf(endMarker, afterHeading);
    if (at !== -1 && (end === -1 || at < end)) {
      end = at;
    }
  }
  const section = markdown.slice(afterHeading + 1, end === -1 ? undefined : end);
  return section.trim();
}

function plainCell(cell: string): string {
  return cell
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .trim();
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => plainCell(cell));
}

function isTableSeparator(line: string): boolean {
  const cells = line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isSpecialLine(line: string): boolean {
  return (
    /^#{1,4}\s/.test(line) ||
    line.startsWith("|") ||
    /^[-*]\s+/.test(line) ||
    /^\d+\.\s+/.test(line) ||
    line.trim() === "---"
  );
}

export function parseTeamDraft(markdown: string): ParsedTeamDraft {
  const titleMatch = markdown.match(/^#\s+(.+)$/m);
  const pathMatch = markdown.match(/\*\*Slug:\*\*\s+`([^`]+)`/);
  const path = pathMatch?.[1]?.trim() ?? "";
  let key = 0;
  const nextKey = () => `k${++key}`;

  function parseInlines(input: string, inherited: string[] = []): { spans: Span[]; markDefs: MarkDef[] } {
    const spans: Span[] = [];
    const markDefs: MarkDef[] = [];
    let index = 0;
    let buffer = "";

    const flush = () => {
      if (!buffer) {
        return;
      }
      spans.push({
        _type: "span",
        _key: nextKey(),
        text: buffer,
        marks: [...inherited],
      });
      buffer = "";
    };

    while (index < input.length) {
      if (input.startsWith("**", index)) {
        const end = input.indexOf("**", index + 2);
        if (end !== -1) {
          flush();
          const inner = parseInlines(input.slice(index + 2, end), [...inherited, "strong"]);
          spans.push(...inner.spans);
          markDefs.push(...inner.markDefs);
          index = end + 2;
          continue;
        }
      }

      if (input[index] === "[") {
        const match = input.slice(index).match(/^\[([^\]]+)\]\(([^)]+)\)/);
        if (match) {
          flush();
          const linkKey = nextKey();
          markDefs.push({ _key: linkKey, _type: "link", href: match[2] });
          const inner = parseInlines(match[1], [...inherited, linkKey]);
          spans.push(...inner.spans);
          markDefs.push(...inner.markDefs);
          index += match[0].length;
          continue;
        }
      }

      buffer += input[index];
      index += 1;
    }

    flush();
    return { spans, markDefs };
  }

  function textBlock(
    style: "normal" | "h2" | "h3",
    text: string,
    listItem?: "bullet" | "number"
  ): PortableTextBlock {
    const { spans, markDefs } = parseInlines(text);
    const block: PortableTextBlock = {
      _type: "block",
      _key: nextKey(),
      style,
      markDefs,
      children: spans.length
        ? spans
        : [{ _type: "span", _key: nextKey(), text: "", marks: [] }],
    };
    if (listItem) {
      block.listItem = listItem;
      block.level = 1;
    }
    return block;
  }

  function tableBlock(lines: string[]): ContentTableBlock {
    const rows = lines
      .filter((line) => !isTableSeparator(line))
      .map((line) => ({
        _key: nextKey(),
        _type: "tableRow" as const,
        cells: splitTableRow(line),
      }));

    return {
      _type: "contentTable",
      _key: nextKey(),
      rows,
    };
  }

  const body: MarketingBodyBlock[] = [];
  const lines = draftPageCopy(markdown).split(/\r?\n/);
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    if (!line.trim() || line.trim() === "---") {
      index += 1;
      continue;
    }

    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && (lines[index] ?? "").startsWith("|")) {
        tableLines.push(lines[index] ?? "");
        index += 1;
      }
      body.push(tableBlock(tableLines));
      continue;
    }

    if (/^#{1,4}\s/.test(line)) {
      const level = line.match(/^#+/)?.[0].length ?? 1;
      const text = line.replace(/^#+\s+/, "").trim();
      if (level === 1) {
        index += 1;
        continue;
      }
      body.push(textBlock(level >= 4 ? "h3" : "h2", text));
      index += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      while (index < lines.length && /^[-*]\s+/.test(lines[index] ?? "")) {
        body.push(textBlock("normal", (lines[index] ?? "").replace(/^[-*]\s+/, ""), "bullet"));
        index += 1;
      }
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      while (index < lines.length && /^\d+\.\s+/.test(lines[index] ?? "")) {
        body.push(textBlock("normal", (lines[index] ?? "").replace(/^\d+\.\s+/, ""), "number"));
        index += 1;
      }
      continue;
    }

    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && (lines[index] ?? "").trim() && !isSpecialLine(lines[index] ?? "")) {
      paragraph.push((lines[index] ?? "").trim());
      index += 1;
    }
    body.push(textBlock("normal", paragraph.join(" ")));
  }

  return {
    title: titleMatch?.[1]?.trim() ?? "",
    path,
    seoTitle: labeledValue(markdown, "Title"),
    seoDescription: labeledValue(markdown, "Meta"),
    h1: labeledValue(markdown, "H1"),
    body,
  };
}
