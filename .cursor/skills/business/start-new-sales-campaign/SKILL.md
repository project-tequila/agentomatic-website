---
name: Start New Sales Campaign
description: >-
  Use when the founder wants to start a new outbound sales campaign for any
  project (e.g. Agentomatic or Craft Vanta): assigns a campaign number, locks
  the ICP with the founder, then runs prospecting, account research, first
  drafts, approval, send and follow-up through the project's sales team, tracked
  in HubSpot.
---
# Start New Sales Campaign

Run by the Head of Sales (`head-of-sales`), who talks to the founder in this repo. Each campaign is separate, numbered and tracked end to end.

## 0. Identify the project
- Confirm which project the campaign is for. Use that project's own Head of Sales, specialists, send identity and SEND-OPS rules. Never mix teams, mailboxes or numbers across projects.

## 1. Assign a campaign number
- Read `.cursor/sales/campaigns/REGISTRY.md` (create it if missing). Campaign IDs follow `<PROJECT-CODE>-C<NNN>`, e.g. `AGM-C001`, `CV-C001`, numbered per project.
- Add a row: ID, name, project, start date, owner Head, status (ICP), HubSpot reference.
- Create the folder `.cursor/sales/campaigns/<ID>/` and put every artifact for this campaign there: `ICP.md`, `prospects.csv`, `research/`, `drafts/`, `sent-log.csv`, `followups/`, `REPORT.md`.

## 2. Lock the ICP with the founder
- Load the `grilling` skill and run it judiciously. Ask only real open questions, give a recommended answer for each, and don't re-ask settled points.
- Cover these:
  - offer and pricing
  - segment or category
  - geography
  - size or brand definition
  - online-presence filter
  - channel (email / WhatsApp / Instagram DM)
  - exclusions, including every prospect contacted in earlier campaigns (check the registry and earlier `prospects.csv` files)
  - volume and daily cap
  - what each prospect row must contain
  - message rules and claim-verification rules
- Write the locked answers to `<ID>/ICP.md` and get the founder's explicit OK. The project's ICP Strategist turns it into hard filters and scoring.

## 3. Set up HubSpot
- Prefer a HubSpot Campaign object named `<ID> - <name>` (via the HubSpot connector's campaign tools) if available. Otherwise use a property or tag holding the campaign ID.
- Each prospect becomes a Company plus a Contact. Create a Deal in the project's pipeline, with the campaign ID set and associated with the campaign. Stages: Shortlisted, Researched, Awaiting approval, Sequenced, Follow-up, Replied, Demo booked, Closed won / lost, Disqualified.
- If the project has no pipeline yet, tell the founder it must be created in the HubSpot UI (the connector can't create pipelines). Meanwhile track stages in `prospects.csv`.

## 4. Run the team, in order, through the project's Head of Sales
Delegate to the Head of Sales with the campaign ID, the path to `ICP.md`, and the rules. The Head routes the work:
1. **ICP Strategist**: filters and scoring from `ICP.md`.
2. **Prospector**: builds the list, enriches contacts, dedupes against all prior campaigns, and marks HubSpot deals Shortlisted.
3. **Account Researcher**: briefs each prospect, verifying every claim on the live, fully loaded site in a real browser, and marks deals Researched.
4. **Copywriter**: writes the first draft per prospect using the project's voice skill and templates, and marks deals Awaiting approval.
5. The Head QA's the drafts. The Head of Sales posts them to the founder in approval batches, in the format the founder prefers.
6. **Send**: only after the founder approves each message, through the project's own send identity. Log every send in `sent-log.csv` and mark the deal Sequenced.
7. **Follow-up agent**: runs the follow-up cadence from the ICP (follow-up drafts need approval too) and handles replies. It updates deal stages and escalates interested leads to the founder for demo or close.
- Stream results in batches and use the team judiciously; don't run every specialist in parallel without need.

## 5. Report and close
- Keep `<ID>/REPORT.md` current: counts per stage, replies, meetings, wins, and lessons learned.
- When the campaign ends, set its status in `REGISTRY.md` and send the founder a short summary.

## Hard rules
- The founder approves every external send, publish or spend. Specialists never send.
- Never invent data, and never put an unverified claim in a message.
- Keep projects isolated: separate team, mailbox or number, and pipeline.
