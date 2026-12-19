---
name: viral-reel-analysis
description: Use when the founder sends a reel, ad or short video they like (file or link) to break down why it works (hook, psychological trick, structure, shots, audio, text, caption) as input for making our own version with viral-reel-remix.
---

# Viral Reel Analysis

Goal: understand WHY a reel works so we can reuse the idea, never copy the footage.

## 1. Get the video
- Chat attachment: use it directly. Link: download to the box (yt-dlp, or a browser subagent if blocked). Save under `<brand>/marketing/remix/<slug>/source/` with the URL, account and any visible public stats (views, likes, comments, shares, post date).
- Extract frames every ~0.5 s with ffmpeg for a contact strip, plus the audio track.
- Send the video to a video-analysis subagent: first ask for a detailed description, then the questions below. Never claim to have watched it yourself.

## 2. Break it down (analysis.md)
1. Hook (0-2 s): what happens on screen, in text and audio; why it stops the scroll.
2. Psychological trick(s): name each and explain the mechanism (curiosity gap, pattern interrupt, before/after, transformation, sensory/ASMR, social proof, scarcity, POV relatability, humour subversion, aspirational identity, satisfying loop, hot take, wait-for-it payoff).
3. Structure and timing: beat-by-beat timeline in seconds; where the payoff lands; whether it loops.
4. Shot list: framing, camera move, subject, location, lighting, transitions.
5. Cast, products, locations: every recurring character, physical product and location (each needs a sheet if remade).
6. Audio: music mood or trend sound, transcribed voiceover, SFX, sync points.
7. On-screen text, caption, hashtags, keywords and call to action.
8. Why it went viral: 3-5 hypotheses, plus the reusable template in one sentence.

## 2b. Optional: reverse-engineer the edit (reverse-any-video)
When the text timing, caption style or transitions drive the reel, use the reverse-any-video skill to rebuild the source as a HyperFrames project in `source/reverse/`: on-screen text with exact in/out times, caption styling, transitions and cut points. Add the timing table to analysis.md. Use it only as a timing and structure reference for our remix; never reuse its footage, audio or exact copy.

## 3. Remix angles
Propose 2-3 ways to reuse the template for the target brand or product: same hook and trick, our own story and visuals. For each: idea, hook line, characters/products/locations needed, estimated length (short by default). Recommend one.

## 4. Show the founder
Send a short summary (hook, trick, template, recommended angle) with the frame strip. Wait for an angle choice before any generation, then run viral-reel-remix.

## Rules
- Inspiration only: never reuse the source's footage, audio, characters, logos or exact script; no real people's likeness.
- Never invent stats; mark anything not visible as unknown.
