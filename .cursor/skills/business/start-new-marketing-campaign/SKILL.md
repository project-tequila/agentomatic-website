---
name: Start New Marketing Campaign
description: >-
  Use when the founder wants to start a new marketing campaign for any
  project: run grill-me to collect every decision needed to start
  (including the campaign goal, audience, offer, channels and budget),
  assign a campaign number, verify publishing and ads accounts, keep
  projects isolated, and run creation, approval, publishing and
  measurement through that project's Head of Marketing.
---
# Start New Marketing Campaign

Run by the CMO (`cmo`), who talks to the founder in this repo. Each marketing campaign is separate, numbered and tracked end to end. This is not a sales outreach campaign and not a 12-month marketing plan; for those, use the sales-campaign or marketing-plan skills.

Do not copy the recipes of channel skills into this one. After the campaign is locked, load the matching skill for the work itself: `ads` and `postplus-ads` for paid media, `ad-creative` for ad variations, `postplus-social` or `social` for organic social, `content-strategy` and related SEO skills for content and search, `launch` for a product or feature launch, `emails` for lifecycle email, `influencer-marketing`, `co-marketing` or `events` when those are the motion, and `measurement` for results (`analytics` for tracking setup).

## 0. Identify the project
- Confirm the project. If it is already clear from the ask, use it; if not, treat it as a first-round grill decision. Use that project's own Head of Marketing, specialists, brand, social accounts, ads accounts, site analytics and publishing rules. Never mix teams, accounts, creatives, audiences, pixels or campaign data across projects.

## 1. Assign a campaign number
- As soon as the project is known, read `.cursor/marketing/campaigns/REGISTRY.md` (create if missing). IDs follow `<PROJECT-CODE>-M<NNN>`, numbered per project, separate from sales campaign IDs (`-C<NNN>`).
- Registry fields: ID, name, project, start date, owner Head of Marketing, status, locked goal (one line: metric, target and timeframe), campaign type, channels used/planned and spend cap if any.
- Create `.cursor/marketing/campaigns/<ID>/`: `GOAL.md`, `BRIEF.md`, `CHANNELS.md`, `PLAN.md`, `creatives/`, `approvals/`, `published-log.csv`, `REPORT.md`.

## 2. Grill for every decision needed to start
- The moment the founder starts a marketing campaign, load `grill-me` (which loads `grilling`) and run it. Do not substitute a short informal checklist, and do not start research, creative production, publishing, ads setup or team delegation until that grill reaches a shared understanding and the founder confirms it.
- Do not copy the grilling recipe here; follow that skill. Work in rounds, ask the current frontier with a recommended answer for each question, look up facts yourself, and do not re-ask settled points.
- The design tree must cover all start decisions, including:
  - campaign name and what this campaign is for;
  - the goal: the outcome in one sentence, the primary metric and a numeric target, the timeframe or end date, the evidence that will count as hitting it, any secondary metric, and what "stop or change course" looks like if the goal is clearly going to be missed;
  - audience: who it is for, and who it is not for;
  - offer, proof, destination (site, form, profile, WhatsApp or other), and claim-verification rules;
  - campaign type, one primary motion or a clear mix: organic social, paid ads, content and SEO, product or feature launch, lifecycle email, influencer or partnership, or events;
  - intended channels and platforms;
  - budget or spend cap, including whether any paid spend is allowed;
  - timeline, cadence and volume (for example posts or ads per week);
  - creative constraints, brand rules and anything that must not appear.
- Finding facts is your job, never the founder's. Look up the next campaign ID, prior marketing campaigns, the project's brand guidelines and messaging, live social and ads accounts, whether each intended channel can actually publish or spend now, and what is already running. Dispatch lookups in parallel with the grill; don't block a whole round on a fact unless later questions depend on it.
- After the founder confirms the shared understanding, write the locked answers to `<ID>/GOAL.md` and `<ID>/BRIEF.md`. Put a one-line summary of the locked goal in `REGISTRY.md`. A draft goal or draft brief is not locked.
- Do not change a locked goal quietly. If the founder wants a new target, update `GOAL.md`, note the change and the date, and refresh the registry line.
- Later reporting compares actual results to this goal. Never invent progress against it.

## 3. Verify channels and accounts before setup
Create `<ID>/CHANNELS.md` from the intended channels locked in the grill, plus the readiness facts you looked up. A channel name alone is not a setup: record the exact account and the actual publishing or spending route.

For each channel record:
- purpose: organic content, paid amplification, search, email, launch announcement, partnership or another named purpose;
- platform and exact business identity: handle, page, ads account, property or mailbox;
- publishing or spending mode: manual app, human-operated desktop, connector or platform API;
- named publisher or media buyer and backup, with no ambiguity about who publishes or turns spend on;
- verified prerequisites: access, permissions, pixel or conversion tracking if paid, destination URL, creative specs and tool restrictions;
- readiness: Ready, Blocked with reason, or Manual only;
- cadence, working hours, batch size, spend cap if any, and response to errors, restrictions or action blocks.

Do not assume a connected social or ads account permits every action. Do not start paid spend, boost a post or publish without founder approval. Never substitute another project's account to bypass a restriction.

No creative enters an approval batch for a channel until its route and named publisher are confirmed. Blocked-channel work stays out of that batch.

## 4. Plan the work without inventing a sales pipeline
- Write `<ID>/PLAN.md`: what will be made, in what order, which channel skill applies to each piece, who the Head of Marketing should assign, and how results will be measured against the locked goal.
- Do not use sales deal stages for marketing campaigns. Track marketing status in the registry and campaign folder: Brief locked, In production, Awaiting approval, Approved to publish, Live, Measuring, Paused, Completed.
- If the project's ads or analytics tools support a campaign name or tag, use `<ID> - <name>`. Use only that project's accounts.
- Record each published or spent item in `published-log.csv`: campaign ID, channel/account, asset, version, batch ID, publisher, timestamp with timezone, observed status, spend if any, and the result metric that feeds the goal.
- If a needed ads account, page or analytics property does not exist, say so and do not claim setup is complete.

## 5. Choose channels intelligently
- Do not blast every platform at once unless the locked brief explicitly calls for a coordinated multi-channel launch and each channel is ready.
- Prefer the channel that can reach the locked audience and serve the locked goal now, not simply the most convenient channel.
- Paid spend is never the default. Use it only when the grill locked a budget and the founder has approved that spend.
- Organic social, paid ads, content, email and partnerships stay attributed separately so their effect on the goal is visible.

## 6. Run the team through the project's Head of Marketing
Delegate with campaign ID and paths to `GOAL.md`, `BRIEF.md`, `CHANNELS.md` and `PLAN.md`:
1. Head of Marketing: assign specialists and load the matching channel skills; do not reinvent those recipes.
2. Product Marketing or brand steward: claims, messaging and destination accuracy against brand rules.
3. Relevant makers: content, creative, paid media, SEO or others named in the plan.
4. Head QA: evidence, wording, destination, channel choice, brand fit and publishing readiness.
5. CMO: approval batches name campaign, batch ID, exact posts, ads, emails or other assets, channel/account, publisher, proposed publish or start date, and spend if any. Creative approval alone is not publish or spend authority.
6. Only the named project publisher or media buyer goes live with an exact founder-approved batch. Specialists never publish, boost or turn on spend.
7. The publisher immediately records observed results in `published-log.csv`. Never mark drafted, queued or scheduled-but-unconfirmed items as live.
8. Measurement: compare live results to the locked goal and flag stop-or-change-course conditions.

Stream work in batches. Do not delegate production until the grill is confirmed and the goal and brief are both locked.

## 7. Reconcile and prevent stalls
- Reconcile approval batches, the published log and live channel state before every new batch. Resolve discrepancies first.
- Flag any approved batch unpublished after 24 hours with blocker and options: publish, reassign or drop. The flag is not publish permission.
- Report performance by campaign and by channel against the locked goal, including spend versus cap when paid media is in use.

## 8. Report and close
- Keep `<ID>/REPORT.md` current: the locked goal versus actual, what ran, by channel, approvals versus live items, spend, results and lessons.
- At close, say whether the goal was hit, missed or changed, update `REGISTRY.md` and send the founder a short summary.

## Hard rules
- When a marketing campaign is started, always run `grill-me` for every decision needed to start it. Do not skip the grill or replace it with a short informal ask.
- Founder approves every external send, publish or spend. Creative approval is not publish or spend approval.
- Specialists never publish or turn on spend; only the named project publisher uses the project's own identity.
- Never invent data, capability, reach or delivery status; never put an unverified claim in an asset.
- Keep projects isolated: team, accounts, creatives, audiences and analytics.
- Do not start production, publishing or spend until the grill is confirmed and the campaign goal and brief are founder-locked.
- If instructions or records conflict, stop that part and ask the founder before changing it.
