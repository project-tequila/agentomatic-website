# Company Fit (25% of Prospect Score)

Score whether a **prospect company** matches the seller’s ICP using **cited public data only**. Calibrate to `.cursor/sales/INSTANCE.md` when that pack is present (`icp`, `verticals`, `geo_assumption`, `product_one_liner`). Do not guess `unset` IDs.

Do not draft outreach. Do not map the buying committee. Do not write CRM. See [contact-access.md](contact-access.md) and [opportunity-quality.md](opportunity-quality.md).

## Goal

An honest **Company Fit Score (0–100)** so outbound effort is worth it.

1. Firmographic profile with sources (or “Not publicly available”)
2. Five dimension scores 0–10 with evidence
3. Tech stack + growth signals + risks
4. Insights a rep can use (not filler)

## Tools

Perplexity, WebFetch/WebSearch for site + news. HubSpot only if the parent asks to **read** an existing Company.

## Process

1. Fetch homepage + about / pricing / careers / blog / integrations / customers (absence is a signal).
2. External search: funding/revenue, hiring, news (12 months), employees, industry.
3. Firmographics: size, vertical, geo, stage, founded. Label estimates vs confirmed.
4. Tech stack from jobs, integrations, embeds. Categorize CRM / marketing / analytics / eng.
5. Growth: hiring, funding recency, launches, expansion.
6. News 6–12 months; flag leadership changes.

Score each dimension 0–10 (7+ needs strong evidence; 5 = unknown; below 5 = negative):

| Dimension | Measures |
|-----------|----------|
| Size Fit | Right size for INSTANCE ICP (SMB / owner-op preferred) |
| Industry Fit | INSTANCE `verticals` or clear phone/WhatsApp lead volume |
| Growth Trajectory | Hiring, funding, expansion |
| Tech Sophistication | Ready for the product without being overbuilt |
| Budget Signals | Could pay for capturing missed calls/leads |

**Company Fit Score** = (sum of five / 5) × 10 → 0–100.

## Output

```markdown
## Company Fit Analysis

**Company Fit Score: [X]/100**

### Dimension Scores
| Dimension | Score | Evidence |
|-----------|-------|----------|
| Size Fit | X/10 | |
| Industry Fit | X/10 | |
| Growth Trajectory | X/10 | |
| Tech Sophistication | X/10 | |
| Budget Signals | X/10 | |

### Company Profile
(name, website, industry, founded, HQ, employees, revenue, funding, stage, ICP note: fit / stretch / poor)

### Growth Signals / Technology Stack / Recent News / Risks / Key Insights
```

## Rules

Never fabricate revenue, headcount, or funding. Cite sources. Do not inflate scores. Flag stale data. Separate fact vs inference. Last 12–18 months first.
