---
name: brand
description: Company brand voice, messaging, and claim discipline. Reads the project instance file and .cursor/docs/brand-guidelines.md. Companion to visual skill brand-guidelines. Never a generic Inter/#2563EB template and never another company's look.
---

# Brand (voice + messaging)

Verbal kit. Visual identity lives in `skill:brand-guidelines`. Do not merge the two.

Load **`.cursor/marketing/INSTANCE.md` first**, then this skill, **before** copy, GTM positioning, offer framing, or SEO title/meta tone. Cite `skill:brand`.

## Source of truth

1. `.cursor/marketing/INSTANCE.md` — company, site, CTA, product truths, editorial names
2. Path in INSTANCE `brand_guidelines_path` (usually `.cursor/docs/brand-guidelines.md`) — voice we-say / we-avoid
3. This skill — ownership and claim discipline only

If INSTANCE or the guidelines file is missing, mark work **INCOMPLETE**. Do **not** invent a brand. User-level claudekit scripts under `~/.agents/skills/brand/` are optional. Do **not** use empty `templates/`, Inter, or `#2563EB`. If this skill and the guidelines doc disagree, **the doc + INSTANCE win** unless Mark locked an update this turn.

Site, primary CTA, product truths, contact, and series names come **only** from INSTANCE. Never invent customers, metrics, testimonials, rankings, case studies, or capabilities.

## Claim discipline

Only state what product truth (INSTANCE + guidelines) and Mark’s locked brief support. If proof is missing, say so. Editorial series named in INSTANCE stay operational, not case-study fiction.

## Verbal vs visual

| Lane | Owner | Kit |
|------|--------|-----|
| Voice, captions, titles, offers, positioning language | Mahima (Mitali frames offers; Mark locks) | `brand` |
| Color, type, frames, CTA treatment, scenes | Mahira | `brand-guidelines` |

Copy must not fight the visual kit. Frames must not fight locked message.

## Split

Do not steal captions from Mahima or frames from Mahira. Do not treat keyword volume as a brand color.
