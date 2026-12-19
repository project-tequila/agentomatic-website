---
name: mailbox-briefing
description: >-
  Use when the user asks for a mailbox briefing, inbox update, new-email check,
  or to prioritize replies from their connected Zoho Mail (e.g. /mailbox-briefing
  or "what's new in my email").
---

# Mailbox briefing

Brief the user on what is new in their connected Zoho Mail inbox so they do not need to open the mailbox. Prioritize replies that need a response.

## When to run

- User invokes `/mailbox-briefing` or asks what is new in email / inbox / mailbox
- User asks to prioritize replies or scan for responses to outbound mail

## Prerequisites

- Zoho Mail MCP connected and authenticated (`user-Zoho-Mail`)
- If auth fails, run the connector auth flow; do not invent inbox contents

## Steps

1. **Resolve account**
   - Call `ZohoMail_getMailAccounts`
   - Pick the account matching the address the user named (default: the primary / only connected account)
   - Note `accountId` and display address for the briefing header

2. **Pull recent mail**
   - Call `ZohoMail_listEmails` with:
     - `path_variables.accountId` = resolved account
     - `query_params.fields` = `subject,messageId,folderId,fromAddress,toAddress,receivedTime,status,summary,hasAttachment,threadId,sender`
     - `query_params.status` = `unread` first (limit 25-50)
     - `query_params.sortBy` = `date`, `sortorder` = `false` (newest first)
   - If unread is empty or sparse, also list `status=all` with a smaller limit (e.g. 15)
   - Include sent (`includesent=true`) only when the user asks about threads they started

3. **Classify priority** (order matters)
   - **P0 - Replies to care about:** inbound that looks like a reply to outreach or a known contact (Re:, thread continuity, clinic/practice domains, people you emailed recently)
   - **P1 - Action needed:** clear asks, meeting requests, billing/admin, founder-only decisions
   - **P2 - FYI / noise:** newsletters, receipts, system mail, marketing - mention count, do not expand unless asked
   - Never mark as replied or archive unless the user explicitly asks

4. **Deep-read high priority only**
   - For each P0 and top P1 message, call `ZohoMail_getMessageContent` with `accountId`, `folderId`, `messageId`
   - Extract: from, subject, received time, 2-4 sentence plain-language summary, any clear ask or deadline
   - Strip quoted history / signatures when summarizing; do not dump full HTML

5. **Deliver the briefing** (chat, concise)
   - Header: mailbox address + time window + unread count
   - **Needs reply** first (P0/P1): bullet each with from, subject, summary, suggested next step (draft reply / escalate / ignore)
   - **Other new mail**: short list or "N newsletters / receipts skipped"
   - If inbox is empty of unread: say so, then optionally 3-5 latest messages
   - End with one line: offer to draft a reply for any P0 (do not send without approval)

## Rules

- Read-only by default - no send, reply, delete, or mark-read unless the user asks
- Outbound sales replies: flag for the Follow-up / CRM path; never auto-send
- Do not invent emails; if the connector errors or returns empty unexpectedly, say so and suggest re-auth
- Keep assistant/account specifics out of this skill; pass the target address in the call or routine prompt

## Success criteria

- User gets a scannable inbox update without opening Zoho
- Replies that need action are clearly first
- No sends or mailbox mutations without explicit approval
