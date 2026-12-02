import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import {
  marketingDocumentId,
  parseTeamDraft,
  usageForMarketingPath,
  type MarketingPageGroup,
} from "../src/lib/team-draft.ts";

const groups = [
  "batch-1",
  "batch-2",
  "batch-3",
  "features-and-guides",
  "live-and-company",
] as const satisfies readonly MarketingPageGroup[];

function loadEnvFile(filePath: string) {
  try {
    const text = readFileSync(filePath, "utf8");
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
        continue;
      }
      const separator = trimmed.indexOf("=");
      const key = trimmed.slice(0, separator).trim();
      const raw = trimmed.slice(separator + 1).trim();
      const value = raw.replace(/^["']|["']$/g, "");
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  } catch {
    // Missing env files are fine. The NDJSON is still written.
  }
}

loadEnvFile(path.join(process.cwd(), ".env"));
loadEnvFile(path.join(process.cwd(), ".env.local"));

const teamRoot = path.join(process.cwd(), "marketing/drafts/agentomatic/team");
const documents = [];

for (const group of groups) {
  const directory = path.join(teamRoot, group);
  const files = readdirSync(directory).filter((file) => file.endsWith(".md")).sort();
  for (const file of files) {
    const parsed = parseTeamDraft(readFileSync(path.join(directory, file), "utf8"));
    if (!parsed.path || !parsed.h1) {
      throw new Error(`${group}/${file} is missing a slug or H1`);
    }
    documents.push({
      _id: marketingDocumentId(parsed.path),
      _type: "marketingPage",
      title: parsed.title || parsed.h1,
      path: parsed.path,
      group,
      usage: usageForMarketingPath(parsed.path),
      published: false,
      h1: parsed.h1,
      seoTitle: parsed.seoTitle,
      seoDescription: parsed.seoDescription,
      body: parsed.body,
    });
  }
}

const outputDirectory = path.join(process.cwd(), "marketing/sanity");
mkdirSync(outputDirectory, { recursive: true });
const outputFile = path.join(outputDirectory, "writing-team-pages.ndjson");
writeFileSync(outputFile, `${documents.map((document) => JSON.stringify(document)).join("\n")}\n`);
console.log(`Wrote ${documents.length} unpublished website pages to marketing/sanity/writing-team-pages.ndjson`);

const token = process.env.SANITY_API_WRITE_TOKEN;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-06-11";

if (!token || !projectId) {
  console.log("Sanity write credentials are not set, so the dataset was not updated.");
  console.log("Import the file without replacing the dataset:");
  console.log(`npx sanity dataset import marketing/sanity/writing-team-pages.ndjson ${dataset}`);
  process.exit(0);
}

const endpoint = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`;

for (let index = 0; index < documents.length; index += 8) {
  const batch = documents.slice(index, index + 8);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      mutations: batch.map((document) => ({ createOrReplace: document })),
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Sanity mutate failed (${response.status}): ${detail.slice(0, 500)}`);
  }
}

console.log(`Upserted ${documents.length} unpublished website pages in ${dataset}. Published stays off.`);
