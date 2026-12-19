---
name: seo-aeo-performance
description: >-
  Use when checking how a locked URL and query cohort is performing after SEO
  or AEO work ships — Search Console plus optional analytics traffic and AI
  citation or citability recheck — not for general marketing scoreboards,
  keyword research, page planning, or the AEO optimization workflow itself.
---
# SEO + AEO performance

**Goal:** run a routine performance check for **both** SEO and AEO on a locked URL/query cohort, and return a labeled report with keep/kill or next-action notes.

**Scope:** measurement only. Does **not** rewrite pages, redo keyword research, or run the AEO readiness pipeline (`seo-pages-to-aeo`). Does **not** invent numbers when windows are too early or tools are missing. Does **not** replace the project's general marketing scoreboard (`performance-monitor`).

**How to run it:** phases run in the order below. Don't start a phase until the one before it has produced its output. At each step, load and follow the named skill instead of reinventing its method. If a named skill or connector is unavailable, do the step as written and say so.

| Phase | When it runs | Skills | Output handed to next phase |
|---|---|---|---|
| 1. Inputs | First, before any metric pull | `grilling` / `grill-me` (only if open questions) | Locked cohort, windows, property IDs, baseline path |
| 2. SEO track | After inputs are locked | `analytics`, `rank-tracker` (+ GSC / analytics tools available). `performance-monitor` is **not** this skill — general scoreboard only | Measured SEO metrics for the cohort (or N/A with reason) |
| 3. AEO track | After or alongside SEO track data gathering | `serp-analysis`, `ai-seo` | Citation / citability recheck vs prior baseline when it exists |
| 4. Report package | Last | none (assembles this skill's SEO + AEO track outputs) | Labeled readout + keep/kill / next actions for the locked cohort |

---

## Phase 1: Lock the inputs
**When:** first. No metric pulls until this is locked.
Ask only what you can't look up from this project's INSTANCE (or equivalent), prior `seo-pages-to-aeo` citation baseline, SEO plan, or saved monitoring files.
- URL and query cohort (must match the locked set used for the work being measured when possible).
- Reporting windows (compare period and baseline period). Too-early windows stay N/A later — still record the intended window.
- Property IDs / tool projects: GSC property, GA4 (or other analytics) property, rank-tracker list — never mix businesses' properties.
- Path to prior citation baseline from `seo-pages-to-aeo` phase 2, if one exists.
- Decision owner for keep/kill notes.
**Output:** locked performance brief.

## Phase 2: SEO track
**When:** after phase 1.
1. **GSC first (orchestrator):** Pull impressions, clicks, CTR, and position for the locked queries/URLs from Search Console (or the project's GSC connector). Label each figure **Measured** with date range, or **N/A** with reason.
2. **GA4 via `analytics`:** For on-site behavior on the locked URLs, load and follow `analytics`. Consult the project's analytics owner when measurement ownership is split — do not reinvent GA4/events/UTM method here. If GA4 or the equivalent ID is unset, mark analytics **N/A** — do not guess a property.
3. Use `rank-tracker` for position snapshots/deltas when that grain is needed. Do **not** substitute `performance-monitor` for this locked-cohort SEO+AEO ship readout (`performance-monitor` is the general marketing scoreboard, not this routine).
4. Too-early post-ship windows: report **N/A** with the reason (for example "indexed < 14 days; window not comparable"), not invented early lifts.
**Output:** SEO track table for the cohort.

## Phase 3: AEO track
**When:** after inputs are locked (may run once SEO pulls are queued; both tracks are required before the report).
1. Recheck citation / citability for the **same** locked queries. (`serp-analysis`, `ai-seo`)
2. When a prior baseline from `seo-pages-to-aeo` exists, produce before/after. When it does not, report current state only and say baseline was missing.
3. Never invent citations or LLM-mention counts. Unchecked surfaces = **N/A** with reason.
**Output:** AEO track table for the cohort.

## Phase 4: Report package
**When:** last, after both tracks have results or explicit N/A rows.
Assemble **this skill's** package from the SEO and AEO track outputs (do not treat `performance-monitor` report shape as the primary template):
- Cohort, windows, property IDs used (or marked unset)
- SEO track (every number **Measured** / **N/A** + date ranges)
- AEO track (every number or citation observation **Measured** / **N/A** + date ranges; before/after when baseline exists)
- Keep / kill / next-action notes for the **locked cohort only** — decisions only; **do not write new content** in this skill
- Open blockers (missing properties, tool outages, too-early windows)
**Output:** performance report package.

## Rules
- Never invent metrics, rankings, citations, or traffic. Missing data = **N/A** with reason.
- Both SEO and AEO tracks are required. A report with only one track is incomplete.
- Phases run in order. Don't skip the input lock.
- This skill ≠ `performance-monitor`. This skill owns the locked-cohort SEO+AEO ship readout; `performance-monitor` is the general marketing scoreboard / anomalies / keep-kill across channels.
- GA4 and on-site behavior go through `analytics` only — load that skill; consult the project's analytics owner when ownership is split. Do not reinvent measurement method here.
- If a named skill or connector is unavailable, do the step as written and say so.
- This skill is terminal for a pure readout. It does not publish, rewrite, or open ads/social/CMS writes.

## Next Best Skill

- **If AEO gaps or extractability caused the miss:** `seo-pages-to-aeo` (re-enter the readiness workflow on the same cohort).
- **If SEO structure / on-page / technical caused the miss:** the named craft skill (`on-page-seo-checker`, `technical-seo-checker`, `site-structure-optimizer`, `serp-markup-builder`, etc.) — then re-measure here.
- **If the cohort was never planned:** `seo-keyword-to-page-plan` first.
- **Pure readout with no fix needed:** stop. This skill is terminal.
