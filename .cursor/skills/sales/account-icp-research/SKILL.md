---
name: Account ICP research
description: >-
  Use when researching or scoring companies against an ICP for outbound — gather
  firmographics, tech, hiring, news, expansion; return fit_score + why_now
  (never invent facts). Complements deep clinic briefs; does not replace them.
---
# Account research (ICP fit + why-now)

Use when finding or scoring companies against an ICP for outbound sales — not for one-off contact scrapes alone.

**Complements** (does not replace) deep clinic/account briefs, email enrichment, CSV/insights patching, and sales-cycle easy-yes filtering.

## Goal
Find companies that match the active ICP and produce evidence-backed account research with a fit score and timed "why now" signals.

## Inputs (gather if missing)
- ICP rules (hard filters + preferred firmographics)
- Geography / specialty / industry focus
- Product being sold and buyer persona
- Any seed list, exclusions, or "easy-to-sell" constraints (e.g. no enterprise long-cycle)

## Research dimensions (collect what exists publicly; never invent)
For each candidate, look for:
1. **Company** — name, website, locations, ownership signal
2. **Industry / specialty**
3. **Revenue** (only if published or reliably estimated from public sources; else omit)
4. **Employee / provider count**
5. **Growth** — hiring velocity, new locations, traffic/volume signals if public
6. **Funding** — rounds, investors, PE/hospital ownership red flags
7. **Technologies** — CRM, phone/scheduling stack, booking widgets, known tools
8. **Hiring activity** — open roles (front desk, SDR, ops, clinicians)
9. **Recent news** — press, awards, leadership changes
10. **Expansion** — new sites, markets, service lines
11. **Strategic initiatives** — digital transformation, after-hours coverage, membership launches, etc.

Sources: company site, careers page, LinkedIn/jobs boards, press, directories. Cite sources. Skip fields you cannot verify.

## Fit score
Score 0–100 against the active ICP:
- Hard-rule fail → cap score low and mark `disqualify` / `deprioritize` with reason
- Weight: hard ICP match, reachable buyer (owner/OM), phone/scheduling pain, why-now urgency, easy sales cycle
- Penalize: enterprise procurement smell, multi-state HQ, oversized headcount, no public contact path

## Output shape (adapt fields; example values are illustrative only)
```json
{
  "account": "Company Name",
  "fit_score": 0,
  "icp_pass": true,
  "buyer": "owner | practice_manager | unknown",
  "why_now": ["signal 1", "signal 2"],
  "firmographics": {
    "industry": "",
    "size": "",
    "geo": "",
    "tech": [],
    "funding_or_ownership": ""
  },
  "contacts": {"phone": "", "email": "", "notes": ""},
  "risks": [],
  "outreach_hook": "one personalized line from real evidence"
}
```
Also write a short prose brief when the user wants human-readable account insights. Persist into the project's canonical insights file when one exists; do not recreate obsolete split files.

## Rules
- Never invent emails, headcount, revenue, or news
- Prefer easy-to-sell local buyers over enterprise even when size is in range
- Prefer Tier/chase order when a list already exists
- When enriching emails: official site/mailto only; flag personal Gmail/Yahoo for human confirm before send
