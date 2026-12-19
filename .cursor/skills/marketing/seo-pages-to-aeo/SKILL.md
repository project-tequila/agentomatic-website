---
name: seo-pages-to-aeo
description: >-
  Use when SEO pages or ready drafts already exist and the ask is AEO, GEO,
  AI-citation readiness, extractability, entity or citation gaps, crawler access
  for answer engines, or a publish quality gate before routine performance
  measurement — not for keyword research, SEO content planning, or post-ship
  ranking and traffic readouts.
---
# SEO pages to AEO

**Goal:** take existing SEO content, drafts, or live pages through an AEO readiness workflow that ends at a quality gate and ship hand-off.

**Scope:** starts after SEO pages or ready drafts exist. Does **not** redo keyword research or SEO content planning (`seo-keyword-to-page-plan`). Does **not** include routine SEO/AEO performance measurement (`seo-aeo-performance`).

**How to run it:** phases run in the order below. Don't start a phase until the one before it has produced its output. At each step, load and follow the named skill instead of reinventing its method. If a named skill is unavailable, do the step as written and say so. Apply `seo-aeo-best-practices` wherever its principles apply; do not restate that checklist here.

| Phase | When it runs | Skills | Output handed to next phase |
|---|---|---|---|
| 1. Inputs | First, before any citation or crawl check | `grilling` / `grill-me` (only if open questions) | Locked cohort: country/lang, URLs/queries, offer truth, approver, live-over-stale edits |
| 2. Citation baseline | After inputs are locked | `ai-seo`, `serp-analysis` | Who gets cited today for the locked queries, with check date |
| 3. AEO gap diagnosis | After citation baseline exists | `ai-seo`, `serp-analysis`, `competitor-analysis` | Why others get cited (not an SEO keyword content-gap redo) |
| 4. Crawler access check | After gaps are named | `technical-seo-checker`, `ai-seo` | robots / AI-crawler access findings for in-scope hosts |
| 5. Entity registry | After access is known | `entity-registry` | Canonical entities for the cohort |
| 6. Extractability audit + fix | After entities are set | `ai-seo`, `geo-content-optimizer`, `content-writer` (non-code); **Dev (`cto`)** when coding is required | Scores/gaps + liftability fixes: code → Dev; else correct craft agent — no unassigned fixes |
| 7. GEO rewrite | After phase 6 | `geo-content-optimizer`, `content-writer` (when rewrite needed) | Dedicated GEO / citation-ready reshape — **separate from** phase 6; **no** authority audit here |
| 8. Authority audit | When diagnosed gaps include authority/trust (after phase 7 GEO, or when that gap is already named) | `domain-authority-auditor` | Measured authority / trust findings only — no invented scores. Not gated like presence |
| 9. Presence (optional) | Only if explicitly approved | `offsite-signal-analyzer` and/or `page-play-builder` parasite guidance via `ai-seo` | Off-site presence plan or skip record |
| 10. Cluster fan-out check | Light; skip if SEO plan already mapped it | `serp-analysis`, `site-structure-optimizer` | Confirm or light-adjust cluster ↔ page coverage |
| 11. Head markup | After content shape is ready | `serp-markup-builder` | Title/meta/schema recommendations for the cohort |
| 12. Site AI layer | After head markup | `ai-seo` | llms.txt / agent-readable site layer notes |
| 13. Quality gate + ship hand-off | Last | `content-quality-auditor` | Pass/fail + ship package; stop before performance measurement |

---

## Phase 1: Lock the inputs
**When:** first. No citation pulls, crawls, or rewrites until this is locked.
Ask only what you can't look up. Prefer this project's files (INSTANCE or equivalent, SEO briefs, page map, live pages) over memory. Incorporate last-minute or live edits over stale briefs.
- Target country and language (sets SERP / AI-answer location).
- URL and query cohort from the existing SEO plan or live pages — do not invent a new keyword set.
- Offer-truth list: what the business may and may not claim.
- Approval owner for ship and for optional presence work.
- Any known prior citation baseline path (for later `seo-aeo-performance` before/after).
**Output:** a locked input brief for this project's cohort.

## Phase 2: Citation baseline
**When:** after phase 1.
1. For each locked query, record who is cited or surfaced today across the relevant answer / AI SERP surfaces. (`ai-seo`, `serp-analysis`)
2. Note check date, engines or surfaces checked, and N/A where a surface wasn't available.
3. Never invent citations. Unchecked = unchecked.
**Output:** citation baseline file for the locked queries.

## Phase 3: AEO gap diagnosis
**When:** after the citation baseline exists.
1. Diagnose **why** cited competitors win (structure, entities, extractability, authority, freshness, third-party presence) — not which keywords they rank for. (`ai-seo`, `serp-analysis`, `competitor-analysis`)
2. Do **not** run `content-gap-analysis` as if this were SEO keyword gap work. That is a different job.
3. Map each gap to the in-scope URLs that should close it.
**Output:** AEO gap list with causes and target URLs.

## Phase 4: Crawler access check
**When:** after gaps are named.
1. Check robots, AI crawler allowances, and indexing/access blockers that would prevent answer engines from fetching the cohort. (`technical-seo-checker`, `ai-seo`)
2. Flag blocks that make later GEO work moot until fixed.
**Output:** crawler/access findings for in-scope hosts.

## Phase 5: Entity registry
**When:** after access is known.
1. Ensure canonical entities (brand, product, people, offers named on the pages) are registered and consistent. (`entity-registry`)
2. Note missing or stale entity profiles that block AI resolution.
**Output:** entity set for the cohort (or explicit gaps).

## Phase 6: Extractability audit + fix
**When:** after entities are set.
Phase 6 is **audit plus necessary liftability fixes** — close Fail/Partial so engines can lift definitions, FAQs, and facts from crawlable HTML (including Dev handoffs for code). Phase 6 does **not** replace **phase 7 GEO rewrite**; that stays its own step.

**Relationship to phase 7:** Phase 6 = “can engines extract?” + fix blockers. Phase 7 = dedicated GEO rewrite / citation-ready reshape only. Run phase 7 after phase 6 for further GEO passes or remaining structural GEO work — do **not** delete GEO rewrite from the pipeline. Authority is **phase 8**, not nested under phase 7.

**Ownership rule (keep the product team in the loop):**
- **If coding changes are needed → Dev (`cto`) fixes them.** Keep the product team in the loop; use a recorded handoff (below). Marketing does not ship code.
- **Otherwise → the correct non-Dev agent fixes them** (e.g. Mahima for brand/crawlable copy under Mark). Dev does not rewrite brand copy without that owner.
- **Do not leave fixes unassigned.** Every Fail/Partial item gets a named owner: Dev or the craft agent who owns that work.

### 6A — Audit
1. Audit each URL for standalone definitions, quotable blocks, answer-shaped sections, and factual density that engines can lift. (`ai-seo`, `geo-content-optimizer`)
2. Score or list gaps per page (Pass / Partial / Fail / Unknown).
3. Scope fixes to Fail/Partial pages — do not bulk-rewrite Pass pages.
4. For each Fail/Partial item, label the fix as **code** (Dev) or **non-code** (named marketing/craft agent).

### 6B — Non-code fixes (correct craft agent)
5. Copy/structure that already can render in crawlable HTML: Mahima under Mark (`geo-content-optimizer`; `content-writer` when body rewrite is required). Other non-code craft → that agent’s owner under Mark.
6. Record drafts/paths in the Phase 6 artifact. Do not invent claims outside the locked offer-truth / entity set. Do not assume Dev will write brand prose.

### 6C — Code fixes → Dev (`cto`) in the loop
7. Coding changes (crawlable HTML exposure, `HomeSeoContent` / `sr-only` shell, crawler-hidden layout, `seo.ts` schema wiring, FAQPage JSON-LD implementation, etc.) → **Dev fixes**. Phase 6 **MUST** Task / hand off to **Dev (`cto`)** — not a silent “note for later.”
8. **No MCP bridge to Dev.** Connection is fleet routing: Medha prepares the brief; Mark routes to `cto`. Skipping this strands product work in marketing = Phase 6 incomplete.
9. **Successful Dev handoff** (record in the Phase 6 artifact):
   - **Prepares (Medha + Mark):** URLs; gap evidence; acceptance criteria; locked claims / entity names; copy pack path if Mahima already wrote prose for Dev to wire in; out-of-scope list.
   - **Receives:** Dev (`cto`) → specialists as needed (e.g. Divya frontend, Daksh schema/routes).
   - **Done means:** Dev confirms **shipped** or **blocked** with reason. “Brief written” alone is not done.
10. FAQPage / head **recommendations** stay in **phase 11**; **implementation** that closes a Phase 6 Fail is a Dev handoff under 6C (may run parallel with Mahima copy — do not block copy on schema, do not skip the Dev Task).

### 6D — Phase 6 complete when
11. Every Fail/Partial item is: (a) fixed by the correct non-Dev agent and verified crawlable, (b) Dev-shipped or Dev-blocked with reason, or (c) explicitly deferred by the approval owner with reason. Unassigned fixes = incomplete.

**Output:** extractability findings per URL; named-owner fix packs for non-code gaps; **Dev handoff record(s)** (brief path + shipped/blocked) for code gaps.

## Phase 7: GEO rewrite
**When:** after phase 6. This is the **dedicated GEO rewrite** step — separate from phase 6 extractability audit + fix. Do not fold GEO rewrite into phase 6 or remove it from the pipeline. **Authority is not part of this phase** — see phase 8.
1. Apply GEO structure and citation-ready reshape for the cohort (or for URLs still needing GEO after phase 6). (`geo-content-optimizer`)
2. Use `content-writer` when body rewrite is required; otherwise annotate and brief. Ownership: Mahima under Mark for prose; Dev (`cto`) only when implementation is code-shaped (same handoff discipline as phase 6C).
3. Scope: do not invent claims; stay within offer truth / locked entities. Skip only if approval owner explicitly defers GEO rewrite with reason — default is to run this phase after phase 6.
4. Do **not** run `domain-authority-auditor` here.
**Output:** rewritten or annotated GEO-ready pages.

## Phase 8: Authority audit
**When:** after phase 7 (or when phase-3 diagnosed gaps already include **authority/trust** and GEO rewrite is done or deferred). This phase is **not** optional/gated the way presence is. If authority/trust is among the diagnosed gaps, run it; if not, record “skipped — no authority gap diagnosed” and move on.
1. Run `domain-authority-auditor` and record Measured findings only — do not invent Moz/Ahrefs DA or other authority scores.
2. Stay audit-shaped: findings and recommendations for Mark / later presence or link work; do not invent off-site placements in this phase.
**Output:** Measured authority / trust audit notes (or explicit no-gap skip).

## Phase 9: Presence (optional / gated)
**When:** only if the approval owner explicitly green-lights off-site presence work.
1. Skip by default. Record "skipped — not approved" when gated off.
2. If approved, use `offsite-signal-analyzer` and/or parasite / third-party page guidance from `page-play-builder` via `ai-seo` principles — load those skills; do not invent a parallel off-site playbook.
**Output:** presence plan, or an explicit skip record.

## Phase 10: Cluster fan-out check (light)
**When:** after on-page AEO work (and presence skip/plan) is settled.
1. Skip entirely if the SEO plan already mapped clusters to these pages.
2. Otherwise lightly confirm that locked queries still belong on the same pages and that fan-out isn't creating cannibalization. (`serp-analysis`, `site-structure-optimizer`)
**Output:** confirm or light-adjust note — not a new full page plan.

## Phase 11: Head markup
**When:** after content shape is ready.
1. Produce title, meta, and structured-data recommendations for the cohort. (`serp-markup-builder`)
2. Stay within offer truth; no invented claims in FAQ or schema.
**Output:** head markup package per URL (or shared template notes).

## Phase 12: Site AI layer
**When:** after head markup.
1. Cover agent-readable site layer needs (for example llms.txt and related machine-readable entry points) for the in-scope host. (`ai-seo`)
2. Recommend only; do not invent site files as live unless implementation is in scope for this run.
**Output:** site AI-layer recommendations.

## Phase 13: Quality gate + ship hand-off
**When:** last.
1. Run publish readiness / EEAT quality gate. (`content-quality-auditor`)
2. Package: locked cohort, citation baseline path, gap list, access findings, entity notes, extractability audit + fixes (phase 6), GEO rewrite (phase 7), authority audit notes or no-gap skip (phase 8), presence skip or plan (phase 9), markup, AI-layer notes, quality verdict, open blockers.
3. **STOP.** Do not pull rankings, GSC windows, or citation deltas as "performance." Hand routine measurement to `seo-aeo-performance`.
Writers and publish owners take implementation and CMS publish from here with their own skills.
**Output:** ship package + quality gate result.

## Rules
- Never invent citation, SERP, crawler, authority, or quality scores. Use live tool data and say when something wasn't checked.
- Phases run in order. Presence (**phase 9**) is gated; skip unless approved. Authority audit (**phase 8**) is **not** gated like presence — run when diagnosed gaps include authority/trust; otherwise record no-gap skip.
- **Phase 6 = extractability audit + liftability fix** (Dev in the loop for code; correct craft agent otherwise). **Phase 7 = GEO rewrite only** — its own phase; do not delete or fold GEO rewrite into phase 6. **Phase 8 = Authority audit** (`domain-authority-auditor`, Measured only) — not nested under GEO.
- **Phase 6 ownership:** coding changes → Dev (`cto`) in the loop with a recorded handoff; otherwise → the correct non-Dev agent (e.g. Mahima for copy). No unassigned fixes; marketing does not ship code; Dev does not own brand copy. No invented MCP bridge — fleet routing only.
- Head markup packages live in **phase 11**; FAQPage/schema **implementation** that closes a Phase 6 Fail is a Dev handoff (6C), optionally paired with a phase 11 brief — never stranded as a marketing footnote.
- No performance / measurement phase in this skill — that is `seo-aeo-performance`.
- Do not redo `seo-keyword-to-page-plan` work; reuse its page map and briefs when they exist.
- Don't reinvent named skills. Load them. If unavailable, do the step as written and say so.
- Nothing ships without the approval owner's yes when the quality gate fails or blockers remain.

## Next Best Skill

- **Primary after ship:** `seo-aeo-performance` — routine SEO + AEO measurement on the same locked cohort (including before/after vs this skill's citation baseline).
- **If body copy still needs writing after phase 6:** finish phase 6 fixes with `content-writer` / project content owner, then continue from phase 7+ (or re-enter phase 13 at ship).
- **If publish / CMS fields are the remaining work:** the project's content or publish owner skills — this workflow stops at the ship package.
- **If the cohort still needs keyword research or a page plan:** `seo-keyword-to-page-plan` first, then return here.
