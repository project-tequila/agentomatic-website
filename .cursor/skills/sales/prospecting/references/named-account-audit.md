# Named-account / URL audit (Prospect Score)

Shared reference used by **`skill:sales-prospect`** (Account Researcher, via Head of Sales) for one company URL or a named account — not a 10–25 list. `skill:prospecting` no longer runs this audit. Load the sibling reference files in this folder.

Calibrate to `.cursor/sales/INSTANCE.md` when the sales pack is present. Humans send. CRM landing is the Head of Sales after founder approval.

## Weights

| Section | Reference | Weight |
|---------|-----------|--------|
| Company Fit | [company-fit.md](company-fit.md) | 25% |
| Contact Access | [contact-access.md](contact-access.md) | 20% |
| Opportunity Quality | [opportunity-quality.md](opportunity-quality.md) | 20% |
| Competitive Position | [competitive-position.md](competitive-position.md) | 15% |
| Outreach Readiness | [outreach-readiness.md](outreach-readiness.md) | 20% |

**Prospect Score** = 0.25×Company + 0.20×Contacts + 0.20×Opportunity + 0.15×Competitive + 0.20×Strategy

| Score | Grade | Action |
|------:|-------|--------|
| 85–100 | A | Invest significant effort |
| 70–84 | B | Pursue with prioritization |
| 55–69 | C | Selective / nurture-friendly |
| 40–54 | D | Low priority |
| 0–39 | F | Deprioritize unless strategic |

## Phase 1 — Discovery

1. Resolve URL (https / www). If unreachable, stop.
2. Fetch homepage + up to ~5 key pages (about, team, pricing, blog, careers, contact).
3. Classify type (SaaS / agency / e-com / enterprise / SMB / startup) against INSTANCE `icp`.
4. Detect vertical against INSTANCE `verticals`.
5. Write a **DISCOVERY BRIEFING** (URL, name, type, vertical, pages, initial signals).

Do not continue if zero pages load.

## Phase 2 — Four analyses

Complete using the discovery briefing and the four reference files above. Same session. Do not invent scores if a section is blocked — mark incomplete and say what failed.

## Phase 3 — Strategy

Complete [outreach-readiness.md](outreach-readiness.md) with the four sections. Draft INSTANCE `voice_name` outreach. Score Outreach Readiness.

## Phase 4 — Aggregate

Write `PROSPECT-ANALYSIS.md` (repo root or path the Head of Sales named).

```markdown
# Prospect Analysis — {Company}

**Prospect Score:** X/100 | **Grade:** A–F | **Action:** …

## Executive Summary
## Score Breakdown
(table with five components + total)
## Company Fit / Contacts / Opportunity / Competitive / Outreach
## Recommended Next Actions
## Head of Sales CRM handoff (Grade A–B only, if approved)
```

Honest grades. Mediocre prospects get mediocre scores.

## Phase 5 — Optional CRM

Only if the founder approves adding to HubSpot: the Head of Sales confirms writes per INSTANCE `crm_writes_require_confirm`. Do not silently create records.

## Rules

1. Stay inside `skill:sales-prospect` + these references — never Task/`subagent_type` for old names (`sales-company`, …).
2. Never fabricate component scores.
3. Calibrate to INSTANCE ICP, not generic B2B SaaS defaults.
4. One scoreboard, not five raw dumps without a total.
