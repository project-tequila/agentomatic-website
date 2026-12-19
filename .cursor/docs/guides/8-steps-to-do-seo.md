# 8 steps to do SEO

Get from a few search ideas to a content plan and one writer-ready brief per page — before anyone writes. Fleet skill: `seo-keyword-to-page-plan`. Stops before writing, publishing, or checking rankings.

## How to run it

1. Open Cursor in this repo and talk to **Mark** first (agent id `cmo`). Do not call Medha unless you named her.
2. Say one of these:
   - "run the 8 steps to do SEO"
   - "run `seo-keyword-to-page-plan`"
   - "do keyword research to a content plan"
3. Bring what you already know (missing pieces get locked in step 1):
   - country and language
   - 2–5 starter search phrases (seeds)
   - 3–5 closest competitors
   - what agentomatic does, does not do, and cannot claim yet
   - who must approve the final keyword set and page map
4. Mark plans; he asks **Medha** (agent id `seo-aeo`) to run the SEO craft through the eight steps in order.
5. **Done** looks like one package: strategy + schedule, one brief per page, final keyword list, groups of related terms, page map, and a short summary (pages, keywords, monthly searches, open questions). Writers start from that package — not before.

| Who | Callsign | Agent id | Job |
|---|---|---|---|
| Talk to them first | Mark | `cmo` | Plans, reviews, answers you |
| Runs the eight steps | Medha | `seo-aeo` | SEO craft when Mark delegates |

## Rules while it runs

- Steps run **in order**. Do not skip ahead.
- **No research pulls** until step 1 is locked.
- **No briefs or schedule** (step 7) until step 6 approval.
- Nothing is applied or published without the approval owner's yes.
- Search volumes, rank difficulty, and Google results come from live tools only — never invented.
- Default filters if you do not set others: rank difficulty (tool score) **35 or below**, monthly searches **50 or more**.
- One keyword-tool project/list per business. Never mix businesses.
- About **one page a week** unless you say otherwise.

## The eight steps

Open the stepped picture: [8 steps to do SEO — flow](./seo-two-page-plan-flow.html). Play or scrub; the full picture is the last step. **Approve** is the gate before briefs.

### 1. Inputs — locked brief

Lock before any research: country and language; 2–5 starter phrases; filters (how hard to rank, min searches); what the business does / doesn't / can't claim yet; 3–5 competitors; which keyword-tool project and list; who approves; page types to park for now (example: comparison pages).

**You get:** a locked input brief.

### 2. Keyword research — filtered list + why people search

Pull related phrases for each starter in the target country. Check odd volume spikes against trends. Keep only terms inside your filters. Drop terms that don't match what you sell or claim (keep the drop list with reasons). Note **why someone searched** (learn vs buy) for each term.

**You get:** active search terms plus excluded terms with reasons.

### 3. Competitor content gap — what they cover that you don't

Find phrases and topics competitors rank for that you don't. Run them through the same filters and "what we can claim" check. Note gap **topics and formats** too (guides, lists, landing pages) — those feed new pages later.

**You get:** gap terms merged into the list, plus a gap-topic list.

### 4. Google results + grouping — related terms, one main phrase each

Open the live Google results page (top 10) for each term in the target country. If two terms share **3 or more** ranking URLs, they belong on the **same page** (one group). Pick the **main phrase** for each group — usually highest searches with a clean results page. Record: why people search, what format wins, top URLs, length, recurring sections, special result blocks (snippet, People Also Ask, AI Overview, video, local), and check date. Drop terms whose results mean something else.

**You get:** groups with main phrases, members, and Google findings.

### 5. Page map — which URL covers which group

One page per group: URL path ending (example: `/ai-receptionist`), page type, place in the site, links in and out. Price/cost searches go to the pricing page only. Propose new pages from gap topics; add only after approval. Parked page types stay out.

**You get:** page map (group → page, URL path, parent, links).

### 6. Google recheck and approval — final terms and map

Re-check live Google results for the whole list. Show the approver adds, moves, and removals with volumes. After yes, sync so these match: final keyword list, groups, page map, targets per page, and the keyword-tool list.

**Gate:** stop until the approval owner says yes. No briefs before that.

**You get:** approved, synced final keyword set and page map.

### 7. Content plan and strategy — schedule + one brief per page

Only after approval. Short strategy: main topic pages vs supporting pages, how groups ladder up, which search reasons each covers, which competitor gaps you attack. Rank pages by total searches, business value, and how winnable the difficulty is for this site now. Biggest wins first. Flag blockers (pricing, compliance, scope of service).

One **writer-ready brief** per page, built only from data above:

- page name, URL path, type, new or update, schedule slot
- who searches and what they want; the one next action (example: request voice demo)
- main phrase + supporting phrases (with volume, difficulty, why they searched); which go in title, H1, H2s, FAQ
- Google findings from step 4 (with check date)
- what top results miss and how this page beats them
- outline directions (H1 / H2 topics — not finished copy)
- title and meta direction
- links in and out
- what the page may and may not claim; open decisions as blockers
- notes on structured data or media the results reward
- sources

Cold-read each brief as a writer with no other context. Fill gaps or list open questions.

**You get:** strategy summary, prioritized schedule, one brief per page.

### 8. Hand-off — the package writers start from

Deliver in schedule order: content plan and strategy; every page brief; final keyword list (active + excluded with reasons); groups and page map; short summary (page count, active keywords, total monthly searches, open questions and blockers).

**You get:** the full package. Writers take it from here.

## What this is not

This does **not** write pages, polish on-page copy, publish, request Google indexing, or track rankings. Those come after hand-off.

| Next job | Who / skill |
|---|---|
| Write from the briefs | Mahima via Mark (content-writer / publish skills) |
| Make drafts ready for AI answer engines (how ChatGPT-style tools cite you) | `seo-pages-to-aeo` |
| After pages ship: request Google indexing / reindex | Medha via Mark (below) |
| After indexing requests: SEO + AI-citation readout | `seo-aeo-performance` |

## After pages ship — Google indexing / reindex

Run this **only after** the URLs from the package are live on https://www.agentomatic.in (new pages, major rewrites, or slug/canonical changes). Sitemap discovery alone is slow; new and changed URLs need an explicit Search Console **Request indexing** pass before you treat the cohort as measurable.

### Tool split (do not mix these up)

| Job | Tool | Notes |
|---|---|---|
| Inspect index status | GSC MCP (`index_inspect` / `batch_url_inspect`) | **Inspect-only.** Record coverage state, last crawl, crawl/indexing allowed, blockers. |
| Request indexing / reindex | Playwright MCP driving the GSC UI | GSC MCP **cannot** submit Request indexing. Do not log a request as sent unless Playwright (or a human in the UI) actually clicked it. |

### How to run it

1. Confirm live absolute `https://` URLs from the production sitemap and/or the shipped page map.
2. Confirm the GSC property (prefer the domain property when available; otherwise INSTANCE `gsc_property_fallback`). Do not invent a property ID.
3. **Inspect first** with GSC MCP for every in-scope URL. Keep the inspect baseline.
4. **Request indexing** with Playwright MCP as a logged-in Search Console operator: URL Inspection → paste URL → **Request indexing**. Use the same flow for already-indexed URLs that changed materially (reindex / recrawl queue).
5. **Daily quota / multi-day.** Google caps Request indexing per property per day. Prioritize money pages and new cluster URLs first. When the UI shows quota exceeded, stop that day, list what succeeded vs deferred, and finish the rest on the next day. Do not re-request URLs that already succeeded (extra submits do not raise queue priority).
6. **Log under** `marketing/seo-audits/` as a dated file, e.g. `indexing-request-status-YYYY-MM-DD.md`: property, sitemap vs inspect notes, per-URL inspect status, request outcomes (succeeded / quota / deferred / blocked), and what remains for the next day.
7. After the request log is complete (or Incomplete with reasons), hand the locked cohort to `seo-aeo-performance` for measurement — not before.

**You get:** an indexing request log + inspect status per URL + path to the audit file.

Print-ready twin: [seo-explained-8-step-guide.html](./seo-explained-8-step-guide.html) (open in a browser → Print → Save as PDF / A4). No PDF binary is kept in the repo.

---

Who to ask next: **Mark** (`cmo`) to run or continue this; he delegates the SEO craft to **Medha** (`seo-aeo`).
