---
name: seo-keyword-to-page-plan
description: >-
  Use when building or refreshing a business's SEO keyword research, keyword
  clustering and competitor content gap analysis, ending in a content plan and
  strategy with writer-ready page briefs. Runs in fixed phases: inputs, keyword
  research, competitor gap, SERP analysis and clustering, page mapping, approval,
  content plan and strategy, hand-off. Stops before writing. After pages ship,
  run the post-ship Google indexing / reindex step before routine measurement.
---
# SEO keyword research to content plan

**Goal:** build a proper keyword research and clustering base, plus a competitor content gap analysis, and turn it into a content plan and strategy that writing agents can take and write from immediately, using their own writing skills.

**Scope:** starts at seed keywords, ends at the hand-off. Writing, on-page optimizing, publishing and rank tracking are not part of this skill. After the writers publish (or after a material URL change), run **Phase 9: Post-ship Google indexing / reindex** before handing the cohort to `seo-aeo-performance`.

**How to run it:** phases run in the order below. Don't start a phase until the one before it has produced its output. At each step, load and follow the named skill instead of reinventing its method. If a named skill is unavailable, do the step as written and say so.

| Phase | When it runs | Skills | Output handed to next phase |
|---|---|---|---|
| 1. Inputs | First, before any data pull | `grilling` / `grill-me` (only if open questions), `competitor-analysis` | Locked brief: country, seeds, filters, offer truth, competitors, approver |
| 2. Keyword research | After inputs are locked | `keyword-research`, `google-trends-research` | Filtered, offer-checked keyword list with intents |
| 3. Competitor content gap | After phase 2 list exists | `content-gap-analysis`, `competitor-analysis` | Gap keywords and gap topics, filtered like phase 2 |
| 4. SERP analysis and clustering | After phases 2 and 3 are merged | `serp-analysis` | Clusters with head keywords and SERP findings |
| 5. Page mapping and new pages | After clusters exist | `site-structure-optimizer`, `page-play-builder` | Page map: cluster to page, slug, hierarchy, links |
| 6. SERP recheck and approval | After page map exists | `serp-analysis` | Approved, synced final keyword set and page map |
| 7. Content plan and strategy | Only after approval | `domain-authority-auditor`, `serp-analysis`, `content-gap-analysis`, `site-structure-optimizer` | Prioritized plan plus one writer-ready brief per page |
| 8. Hand-off | Last planning step | none | Package the writers start from |
| 9. Post-ship Google indexing / reindex | After URLs are live in production (new pages, major rewrites, or canonical/slug changes) | GSC URL Inspection / Request indexing; `batch_url_inspect` for status | Indexing request log + inspect status; then measurement via `seo-aeo-performance` |

---

## Phase 1: Lock the inputs
**When:** first. No data pulls until this is locked.
Ask only what you can't look up.
- Target country and language (sets keyword-tool and SERP location).
- 2-5 seed keywords describing what the business sells.
- Filters: max keyword difficulty (default KD 35 or below) and min monthly searches (default 50 or more).
- Offer-truth list: what the business does and does NOT do, and claims it can't make yet.
- 3-5 closest competitors (`competitor-analysis`).
- Which keyword-tool project and list the keywords go into. Never mix businesses' projects or lists.
- Approval owner.
- Page types that are parked (for example comparison or vs pages).
**Output:** a locked input brief.

## Phase 2: Keyword research
**When:** after phase 1.
1. **Pull every variation** for each seed in the target country: related, questions, prepositions, comparisons, plus modifiers (audience, industry, time of day). Export volume, KD, CPC and all intents. (`keyword-research`)
2. **Sanity-check spikes** in volume against the trend baseline. (`google-trends-research`)
3. **Filter** to the KD and volume limits. Record every intent the tool shows, primary first, then secondary, in the tool's order. Note deliberate exceptions and why.
4. **Offer-truth pass:** drop terms for features the business doesn't have, unrelated meanings, and other brands' terms unless comparison pages are in scope. Keep the dropped terms with reasons.
**Output:** filtered keyword list (active plus excluded with reasons).

## Phase 3: Competitor content gap
**When:** after the phase 2 list exists, so gaps are measured against it.
1. Find keywords and topics the competitors rank for that the business doesn't. (`content-gap-analysis`)
2. Run gap terms through the phase 2 filter and offer-truth pass.
3. Note gap **topics and formats** too (what competitors cover that the business has no page for). These feed new pages in phase 5 and angles in phase 7.
**Output:** gap keywords merged into the phase 2 list, plus a gap-topic list.

## Phase 4: SERP analysis and clustering
**When:** after phases 2 and 3 are merged into one list.
1. Get the live top 10 in the target country for each keyword. (`serp-analysis`)
2. **Cluster:** two keywords sharing 3 or more ranking URLs belong on the same page.
3. Pick each cluster's **head keyword**, usually the highest volume with a clean SERP.
4. For each head keyword, record the SERP findings: dominant intent, winning format (guide, list, landing page, tool), top URLs, observed length range, recurring sections, and SERP features (featured snippet, People Also Ask, AI Overview, video, local pack). Note the check date.
5. Remove keywords whose SERP shows a different meaning or product.
**Output:** cluster file with heads, members and SERP findings.

## Phase 5: Page mapping and new pages
**When:** after clusters exist.
1. One page per cluster, with a slug and page type.
2. Commercial and transactional terms go to their cluster's high-intent page; only price and cost terms go to the pricing page. Keep parked page types out.
3. **New pages:** from phase 3 gap topics and phase 2 modifiers, find audiences, industries or use cases with real volume that no page covers. Fewer than 3 shared URLs with existing heads means a page of its own. Propose them; add only after approval.
4. Place pages in the site hierarchy, navigation and internal-link plan (`site-structure-optimizer`). Use `page-play-builder` when many pages share one template (industries, locations, use cases).
**Output:** page map (cluster to page, slug, type, parent, links in and out).

## Phase 6: SERP recheck and approval
**When:** after the page map exists, before any plan or brief is written.
1. Re-pull live top 10s for the whole list. Move keywords whose overlap points to another page and remove mismatched ones. If the SERP tool runs out of credits, list the unchecked terms, ask whether to keep them, and rerun only when asked. (`serp-analysis`)
2. Show the approver the proposed adds, moves and removals with volumes and before and after totals.
3. After approval, back up and update together: final keyword list, cluster file, page mapping plan, target keyword list by page, and the keyword tool's saved list. Check that keyword sets and totals match across all of them.
**Output:** approved, synced final keyword set and page map.

## Phase 7: Content plan and strategy
**When:** only after phase 6 approval.
1. **Strategy summary:** the pillars and hubs, how clusters ladder up to them, which intents and funnel stages each covers, and the main competitor gaps you're attacking.
2. **Prioritize and schedule:** rank pages by total volume, business value and how winnable the KD is for this site now (`domain-authority-auditor`). Biggest wins first, about one page a week unless told otherwise. Flag any business decision a page depends on (pricing or trial, compliance, scope of service) as a blocker.
3. **Writer-ready brief for every page**, built only from data gathered above:
   - **Page:** name, slug, type (pillar or hub, feature, industry, pricing, blog), new or update of an existing URL, schedule slot.
   - **Reader and goal:** who searches this, what they want, funnel stage, and the one CTA.
   - **Keywords:** head keyword with volume, KD and intents; every supporting keyword with volume and intent; question keywords. Mark which go in the title, H1, H2s and FAQ.
   - **SERP findings** from phase 4, with check date.
   - **Gap and angle:** what top results miss and how this page beats them (from phase 3, `content-gap-analysis`).
   - **Suggested outline:** H1 direction and ordered H2/H3 topics covering the cluster and questions. Directions, not finished copy.
   - **Title and meta direction:** keyword placement and length limits.
   - **Internal links:** links in, links out, suggested anchors (`site-structure-optimizer`).
   - **Offer truth:** what the page may and may not claim; open decisions flagged as blockers.
   - **Structured data and media notes:** markup type (for example FAQ, Service, Article) and any tables, images or comparisons the SERP rewards.
   - **Sources:** files and tool data the brief came from.
4. **Cold-read check:** read each brief as a writer with no other context. If they'd need to ask anything, fill the gap or list it as an open question.
**Output:** content plan and strategy document plus one brief per page.

## Phase 8: Hand-off
**When:** last planning step, after phase 7 passes the cold-read check.
Deliver as one package, in schedule order:
- Content plan and strategy (phase 7)
- One writer-ready brief per page
- Final keyword list (active plus excluded with reasons)
- Cluster file and page map
- Short summary: pages, active keywords, total monthly searches, open questions and blockers
Writers take it from here with their own writing skills. **After those URLs are live**, run Phase 9 before treating the cohort as measurable.

## Phase 9: Post-ship Google indexing / reindex
**When:** after phase 8 pages (or any material URL change from this plan) are live on the canonical host. Also run after major rewrites, slug/canonical changes, or a sitemap expansion that adds new public URLs.

**Why:** Discovery via sitemap alone is slow and incomplete. New and changed URLs need an explicit Google Search Console **URL Inspection → Request indexing** (or reindex) pass so the cohort can enter the index before `seo-aeo-performance` measurement.

### Steps
1. **Confirm live URLs.** Pull the production sitemap on the canonical host (e.g. `https://www.agentomatic.in/sitemap.xml`) and/or the shipped page list from the page map. Use absolute `https://` URLs only.
2. **Confirm the GSC property.** Prefer the domain property when available (e.g. `sc-domain:agentomatic.in`). Fall back to the INSTANCE `gsc_property_fallback` URL-prefix property. Do not invent a property ID.
3. **Inspect first.** Run URL Inspection (MCP `batch_url_inspect` / `index_inspect`, or the GSC UI) for every in-scope public URL. Record coverage state (`URL is on Google` / `URL is not on Google`), last crawl, crawl allowed, indexing allowed, and any page fetch or robots blockers.
4. **Request indexing / reindex.**
   - **New or not-indexed URLs:** in GSC → URL Inspection → paste URL → **Request indexing**.
   - **Already indexed but materially changed:** same flow — Request indexing to queue a recrawl (reindex).
   - Cap: Google enforces a daily request quota per property. Prioritize money pages and new cluster URLs first; finish the rest on the next day if quota runs out. Log what was requested vs deferred.
5. **MCP limitation.** If the GSC MCP (or other automation) can inspect but **cannot** call Request indexing, do not pretend the request was sent. Document:
   - that automation could not request indexing,
   - the full URL list with inspect status,
   - **manual steps** for the operator (Search Console UI path above),
   - and write a dated status file under `marketing/seo-audits/` (e.g. `indexing-request-status-YYYY-MM-DD.md`).
6. **Sitemap hygiene.** Ensure the live sitemap lists every public URL in scope and that GSC has the sitemap submitted (`list_sitemaps` / Sitemaps report). If GSC still shows an old submitted count after a large sitemap expand, note the last download date and whether a resubmit or wait-for-recrawl is needed. Platform/sitemap code fixes go to Deepak via Mark/Dev — not silently.
7. **Stop conditions.** Do not invent indexed counts. Do not claim a URL is indexed from a browser SERP alone. Quotas, auth gaps, or missing property access → banner Incomplete and hand the list to the CMO.

**Output:** indexing request log (requested / deferred / blocked) + inspect status per URL + path to the audit file. Then hand the locked cohort to `seo-aeo-performance` for measurement (not this skill).

## Rules
- Never invent volumes, difficulty or SERP results. Use live tool data and say when something wasn't checked.
- Phases run in order. Nothing in phase 7 starts before phase 6 approval.
- Nothing is applied or published without the approval owner's yes.
- Phase 9 runs only after URLs are live; it does not replace writing or AEO readiness.
- Don't create recurring jobs for one-off rechecks unless asked.
- Don't substitute `site-architecture` or `programmatic-seo`; use `site-structure-optimizer` and `page-play-builder`.

## Next Best Skill

- **After writing / on existing pages or drafts needing AEO:** `seo-pages-to-aeo` — citation readiness through quality gate and ship hand-off (does not redo this keyword-to-page plan).
- **After URLs are live:** Phase 9 (this skill) — Google indexing / reindex, then `seo-aeo-performance`.
- **Routine SEO + AEO measurement after ship + indexing request:** `seo-aeo-performance` — not part of phases 1–8; run after Phase 9.
- **Writing from the briefs:** the project's content-writer / publish skills — planning stops at hand-off; indexing is Phase 9.
