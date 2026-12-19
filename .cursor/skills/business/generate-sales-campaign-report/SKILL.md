---
name: Generate Sales Campaign Report
description: >-
  Use when the founder asks for a report, status or results of a specific
  numbered sales campaign (e.g. CV-C001, AGM-C001), mid-campaign or at close.
  Builds a one-page report from HubSpot plus the campaign folder.
---
# Generate Sales Campaign Report

## Inputs
- The campaign ID. If it's unclear, list the campaigns from `.cursor/sales/campaigns/REGISTRY.md` and pick the one meant; ask only if it's still ambiguous.

## Gather the data (never invent numbers; mark anything missing as 'n/a' and say why)
- `.cursor/sales/campaigns/<ID>/`:
  - `ICP.md`
  - `prospects.csv`
  - `sent-log.csv`
  - `followups/`
  - any cost notes
- HubSpot: the deals tagged with or associated to the campaign ID. Get the stage counts, amounts, closed-won values and dates. If the counts disagree with the files, say so.
- Message-level outcomes from the Follow-up agent's logs: replies, objections, blocks, bounces.

## Write `.cursor/sales/campaigns/<ID>/REPORT.md` (one page)
1. **Header**:
   - campaign ID and name, project
   - offer and price
   - the ICP in one line
   - channel, start and end dates
   - status
   - as-of timestamp in the founder's timezone
2. **Funnel**:
   - counts for prospects found, researched, drafted, approved, sent, followed up, replied, interested, demo or call booked, won, lost, disqualified
   - conversion rates: reply over sent, interested over sent, won over sent, won over replied
3. **Money**:
   - revenue won, average deal size, pipeline value still open
   - costs: tools, messaging fees, data
   - cost per reply, cost per win
4. **Speed**:
   - median days from send to first reply and from reply to close
   - which touch (initial or follow-up number) got the most replies
5. **What worked**:
   - the best and worst segments (category, area, score band, size)
   - the best opener or angle
   - the top objections and the answers that worked
   - deliverability: bounces, blocks, reports
6. **Next actions**:
   - open hot leads, with owner and next step
   - recommended changes for the next campaign (ICP, copy, cadence, cap)

## Deliver
- Post a short summary in chat: the headline numbers plus the top 3 next actions. Link the `REPORT.md` file.
- Update the campaign's status line in `REGISTRY.md`.
- On request, also turn the report into a PDF or slide.
