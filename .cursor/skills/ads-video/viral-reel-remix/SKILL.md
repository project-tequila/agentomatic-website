---
name: viral-reel-remix
description: Use after viral-reel-analysis, once the founder picks an angle, to produce our own short reel in Google Flow from several joined clips, with consistent character, product and location sheets, then caption, keywords and an approved post.
---

# Viral Reel Remix (Google Flow)

Rules: the founder approves the plan before generation, any unusual credit spend, and every post. Inspiration only, our own story and visuals. Never print secrets. Brand-agnostic: use the target brand's own assets and accounts.

## 1. Script and shot plan
From analysis.md and the chosen angle write `plan.md` (generate hook options with the hormozi-hooks skill and pick the strongest): hook line, beats with timings, clip breakdown (each Flow clip up to 8-10 s; keep total short, typically 10-20 s), voiceover lines, on-screen text, music mood, ending (payoff, loop or end card). List every character, physical product and location. Show the founder and wait for OK.

## 1b. Visual storyboard (longer videos)
For any reel over ~12 s or with more than one clip, build a visual storyboard right after the reference sheets (step 2) and before generating video: one frame per shot (generated with the image model using the character, product and location sheets), labelled with shot number and timing, characters in shot, action, dialogue and voiceover lines (verbatim, with who speaks), on-screen text and caption segments (verbatim, with timing), SFX and music cues, camera, lens, framing, movement, lighting and transition. Optional HyperFrames animatic (recommended for anything over 12 s): before spending any Flow credits, put the storyboard frames into the brand kit template as timed stills with the on-screen text, caption segments and scratch voiceover, render a low-res preview and show it with the storyboard. Save storyboard.png (and animatic.mp4) in the remix folder and show it to the founder with the plan; generate video only after approval.

## 2. Reference sheets (REQUIRED before any video)
Build and save in Flow every sheet the plan needs; reuse saved ones when they fit.
- Character sheet per character (people in the ad by default; reuse saved Flow characters first; photoreal look): the house standard from ai-product-commercial (turnaround, expressions, details, outfits, character info text). Original looks only; Flow refuses real people.
- Product reference sheet per physical product, from the real e-commerce images, with the verbatim website description captured (as in ai-product-commercial).
- Location sheet per location: wide establishing view, 3-4 angles (reverse, close details, entrances), time of day, lighting, colour palette, props and textures, plus a location info text. Save as a reusable Flow asset named "<Location> Location Sheet".
Check each sheet for errors before use; keep copies in `<brand>/marketing/remix/<slug>/sheets/`.

## 3. Generate clips
Every clip prompt carries a full DIRECTION block per shot: camera body/look, lens (focal length, aperture), framing, camera movement, lighting (key/fill/practicals, colour temperature), tone and colour grade, texture (film grain, skin pores, fabric detail, no plastic AI skin), continuity notes (wardrobe, props, screen direction, eyelines, time of day) and editing intent (cut point, match cut or hard cut, pacing). Characters must look photoreal: natural skin texture, imperfections, real proportions.
One Flow generation per clip, using the relevant sheets as ingredients and the same style block, character, product and location descriptions in every clip prompt for continuity. Describe the first frame of each clip to match the last frame of the previous one. Review frames; regenerate only failing clips.

## 4. Assemble (HyperFrames)
Upscale each clip to 1080p, normalise (fps, format) and join them into one footage file. Then build the cut in HyperFrames (skills: hyperframes, hyperframes-cli, hyperframes-registry, media-use; read them, don't improvise their recipes). Start from the brand's kit: for Agentomatic, follow `.cursor/docs/brand-guidelines.md` and build a HyperFrames kit from the live site's tokens if one doesn't exist yet. Layer over the footage the kinetic hook text (0-2 s), the timed caption segments taken verbatim from the storyboard, transitions as planned (search the registry before hand-building one), the brand logo end card (held 2 s or more) and the music/VO mix. Run `check` until there are 0 errors, render 1080x1920, then apply ffmpeg loudnorm I=-14 (AAC 192k, faststart). The end chime must sync to the CTA button press: the "ting" starts on the exact frame where the DM button's press animation lands (shadow collapsed), with the music ducked slightly under it; verify in the render. Pull 3 check frames (hook, mid, end card at the press). Other brands: build their own kit from their site's tokens first.

## 5. Quality gate
Characters, products and locations stay consistent across clips; hook lands in the first 2 s; no garbled text, glitches or morphing; no source footage, logos or other brands.

## 6. Caption and keywords
Write the caption with a hook first line, search keywords in plain words (Instagram search reads captions), the product page link if a product features (no "link in bio"), a CTA, a disclaimer for other companies' brands, and 3-8 targeted hashtags. Suggest on-screen text keywords and a cover frame.

## 7. Show and post
Attach the cut, a frame strip and the caption. Post only on explicit approval, once per approved account, as a Reel (confirm media_product_type = REELS). Log the post and later its performance against the source's template.
