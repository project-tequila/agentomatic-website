# Sales instance — Agentomatic

This repo is the public site for Agentomatic. Inbound leads enter through /contact and `src/app/api/leads/hubspot`.

| Field | Value |
| --- | --- |
| company_name | Agentomatic |
| site_url | https://www.agentomatic.in |
| site_host | www.agentomatic.in |
| sender_mailbox | pranay@agentomatic.in (Zoho Mail). Only Agentomatic mailbox. Never flaiti97@gmail.com. |
| hubspot_portal | 246760755 |
| product_one_liner | your ai front desk. Answer, qualify, book, and hand off with context. |
| product_truths | See .cursor/docs/brand-guidelines.md and `.cursor/marketing/INSTANCE.md`. Plans on /pricing: starter $299/month, growth $799/month, enterprise custom. Do not invent discounts, SLAs, or case-study metrics. |
| primary_cta | request voice demo at https://www.agentomatic.in/contact |
| icp | Target is set per campaign: the ICP is locked with the founder when CoS opens each campaign (start-new-sales-campaign). Product: AI front desk. |
| verticals | Set per campaign with the ICP. Do not invent a customer logo. |
| geo_assumption | India-first when unspecified. State the assumption. |
| voice_name | agentomatic |
| voice_notes | Calm, direct, lowercase, operational. For the team, not instead of them. No hype and no "replace your receptionist." |
| crm | HubSpot. Writes go through `src/app/api/leads/hubspot` for the contact form. Specialists do not write the CRM unless the founder confirms the write. |
| hubspot_mcp | user-hubspot (Agentomatic portal 246760755 only). Pipeline and stage IDs stay unset until INSTANCE or env names them. |
| sales_os_path | unset |
| inbound_form_endpoint | POST `src/app/api/leads/hubspot` from /contact |
| crm_writes_require_confirm | yes |
| pipeline_mode_inbound | unset |
| pipeline_mode_outbound | unset |
| lead_source_inbound_values | unset |
| lead_source_outbound | unset |
| pipeline_stages | unset |
| deal_properties | unset |
| fit_score | 1–5 scale in the Follow-up agent, as a note for the founder. Do not invent a second score. |
| agent_owner_head | Head of Sales (`head-of-sales`) |
| agent_owner_icp | ICP Strategist (`icp-strategist`) |
| agent_owner_prospecting | Prospector (`prospector`) |
| agent_owner_research | Account Researcher (`account-researcher`) |
| agent_owner_copy | Copywriter (`copywriter`) |
| agent_owner_followup_inbound | Follow-up (`follow-up`). Follow-up absorbed the old inbound role. There is no separate inbound sales agent. |
| ga4_mcp | user-analytics-mcp |
| skill_ownership_map | Head of Sales: start-new-sales-campaign, generate-sales-campaign-report, sales-report, sales-report-pdf, sales-orchestrator, revops, sales-enablement (QA only); owns all HubSpot writes. ICP Strategist: sales-icp, sales-qualify, prospecting (segment design). Prospector: prospecting (list building only), sales-contacts, sales-qualify. Account Researcher: sales-prospect, sales-research, sales-contacts, sales-competitors, sales-qualify, sales-prep. Copywriter: agentomatic-email-voice, sales-outreach, sales-objections. Follow-up: agentomatic-email-voice, sales-followup, sales-objections, sales-qualify, revops, sales-proposal, sales-enablement. Head of Sales owns the founder-facing answer. Full skill attachment stays on the agent files. |
| product_marketing_path | .cursor/docs/brand-guidelines.md |
| offer | AI front desk: inbound calls, lead qualification, appointments, reminders, and warm handoff. Public prices are only the three plans on /pricing. |
