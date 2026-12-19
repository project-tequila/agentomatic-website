# Zubair Trabzada sales pack (installed)

Upstream: [zubair-trabzada/ai-sales-team-claude](https://github.com/zubair-trabzada/ai-sales-team-claude)

Pinned clone SHA: `efef8b8a4ce8c93d8d6b4af9d1423db38f0de2ce`  
Local clone: `.cursor/vendor/ai-sales-team-claude`  
Re-install: `python3 .cursor/vendor/install_zubair_sales_skills.py`

## What we installed

- **14 skills** under `.cursor/skills/sales/` (mirrored in `.agents/skills/sales/`):
  - `sales-orchestrator` (their `sales/SKILL.md`) plus `scripts/` and `templates/`
  - `sales-prospect`, `sales-research`, `sales-qualify`, `sales-contacts`, `sales-outreach`, `sales-followup`, `sales-prep`, `sales-proposal`, `sales-objections`, `sales-icp`, `sales-competitors`, `sales-report`, `sales-report-pdf`
- Their five “agents” as **files only** in `_zubair-agents/` — **not** Cursor people. `sales-prospect` runs those five jobs as **in-session slices**.

## What we did **not** install

- Their 5 files were **not** copied to `.cursor/agents/Sales/`. Sales agents are the six in `.cursor/agents/Sales/`: head-of-sales, icp-strategist, prospector, account-researcher, copywriter, follow-up.
- Their `install.sh` was **not** run against `~/.claude/` (that is Claude Code home, not this product pack).

## Overlap with the existing pack (next step)

We already had Corey-style `prospecting`, `revops`, and `sales-enablement`, plus named-account audit **references** inside `prospecting`. This Zubair pack reintroduces overlapping names (`sales-prospect`, `sales-contacts`, competitors, outreach, objections, prep). Do **not** load both stacks on one brief until ownership is decided.

Existing org skills to keep: `prospecting`, `revops`, `sales-enablement`.
