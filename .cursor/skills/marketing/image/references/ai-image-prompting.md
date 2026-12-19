# Commercial AI Image Prompting Guide

How to write agency-grade, art-directed image prompts for AI image generation models (Google Flow / Gemini / Nano Banana, Flux Pro & Kontext, Ideogram 3.0, GPT Image, Midjourney).

---

## Mandatory 4-Pillar Prompt Anatomy

Every commercial image prompt **must** include all four pillars. Write prompts like a creative director briefing a commercial photographer — never use vague shortcuts like "nice lighting" or "professional photo."

```text
[1. Subject]
+ [2. Environment]
+ [3. Camera & Framing]
+ [4. Mood, Style, Texture & Lighting (Source + Direction + Quality/Shadows + Color Temp)]
+ [Constraints / Aspect Ratio]
```

### Pillar 1: Subject
Define the hero with zero ambiguity:
- **Exact object or person:** product type, shape, proportions, material, color, finish, label/packaging accuracy; or person's age, styling, wardrobe, posture, expression, and hand interaction.
- **Placement & action:** where the subject sits in frame (centered hero, right third, tilted 15°, mid-pour, held naturally in hand).
- **Reference binding:** when generating visuals for a real client product or recurring character, attach the `product-reference-sheet` or `character-reference-sheet` as an ingredient/reference image and state what must stay 100% locked (logo, cap, label text, colorway).

### Pillar 2: Environment
Anchor the subject in a believable physical world:
- **Surface / base:** exact material (honed travertine, dark oiled walnut, brushed stainless steel, wet matte black slate, crumpled raw linen, warm terrazzo).
- **Foreground, midground & background:** specific supporting props (kept minimal so they never compete with the hero), spatial depth, and architectural/natural backdrop.
- **Time of day & atmosphere:** crisp morning air, golden hour warmth, moody dusk, clean daylight studio cyclorama.
- **Copy safe zone:** explicitly reserve clean negative space (e.g., "open soft-focus stone wall across upper-left third for headline overlay") whenever the asset is an ad or hero banner.

### Pillar 3: Camera & Framing
Control the optical look instead of letting the model guess:
- **Shot size:** extreme close-up / macro, tight close-up, medium close-up, medium shot, three-quarter, full body, wide establishing, or 90° flat-lay.
- **Camera angle & height:** eye-level, slightly low-angle (10°–20° hero dominance), 45° tabletop angle, or strict overhead top-down.
- **Lens focal length:**
  - `24mm–35mm`: environmental lifestyle, architectural depth, energetic editorial.
  - `50mm`: natural human-eye perspective, grounded tabletop and lifestyle.
  - `85mm–105mm`: flattering portrait & product compression, luxury studio hero, creamy background separation.
  - `100mm macro`: jewellery, skincare textures, droplets, fabric weave, food details.
- **Aperture & depth of field:** `f/1.8–f/2.8` (razor-thin focus plane, strong bokeh), `f/4–f/5.6` (subject fully crisp, background softly blurred), `f/8–f/11` (edge-to-edge sharpness for flat-lays and multi-product lineups).
- **Composition & aspect ratio:** rule of thirds, centered symmetry, diagonal leading lines, plus exact ratio (`4:5`, `9:16`, `1:1`, `16:9`, `1.91:1`).

### Pillar 4: Mood, Style, Texture & Lighting
This pillar is what separates cheap AI output from paid-campaign creative:
- **Mood:** emotional tone and pacing (warm quiet luxury, crisp clinical clarity, tactile artisanal warmth, kinetic high-energy, moody editorial drama).
- **Style:** visual medium, art direction, and color grade (commercial studio photography, magazine editorial, medium-format film look, subtle Kodak Portra warmth, ultra-clean studio packshot, high-fashion flash).
- **Texture:** concrete micro-surface details the viewer can almost feel (cold condensation beads, frosted glass translucency, brushed brass micro-scratches, raw cotton slub, natural skin pores, porous stone pitting, crisp specular edges, delicate dust motes or steam wisps).
- **Lighting (ALL 4 sub-details required):**
  1. **Light source:** exact physical source(s) — e.g., large diffused 4-foot octabox, bare studio strobe with tight snoot, hard late-afternoon sun through tall window, soft overcast skylight, warm practical tungsten sconce, subtle LED rim tube.
  2. **Direction & angle:** exact placement relative to camera/subject — e.g., key light at 45° camera-left and 30° elevated; white foam-board bounce fill at camera-right; narrow rim/kicker light from back-right to outline edges and ignite glass caustics; overhead soft fill.
  3. **Quality & shadow behavior:** hard crisp shadows vs. soft feathered falloff, shadow direction and length, specular highlight shape (long vertical strip-box reflection on glass vs. tiny pinpoint sparkle on jewellery), contrast ratio (high-contrast chiaroscuro vs. airy low-contrast high-key).
  4. **Color temperature & color contrast:** e.g., warm 3400K golden key light balanced by cool 5800K ambient shadow fill, or neutral 5500K daylight throughout.

---

## Pre-Flight Prompt QA Checklist

Run this check before generating or handing off to `image-batch-runner`:
- [ ] **Subject** specifies exact object/person, materials, colors, finish, and placement.
- [ ] **Environment** names the surface, background depth, props, and negative space for copy (if ad/banner).
- [ ] **Camera & framing** state shot size, camera angle, lens focal length, depth of field, and aspect ratio.
- [ ] **Mood, style & texture** include tangible tactile/surface details and color palette.
- [ ] **Lighting** explicitly specifies **source**, **direction/angle**, **shadow quality/falloff**, and **color temperature**.
- [ ] **Constraints** block unwanted baked-in text, watermarks, distorted hands, or extra brand logos.

---

## Commercial Prompt Examples (Gold Standard)

### 1. D2C Skincare / Cosmetics Hero (Paid Ad — 4:5)
```text
[Subject] A frosted amber glass 50ml facial serum dropper bottle with a matte black rubber bulb and brushed gold collar, standing upright slightly right of center, fine micro-droplets of cold water clinging to the glass.
[Environment] Resting on a raw honed beige travertine stone plinth beside a small white ceramic dish and an out-of-focus olive branch in the background, sunlit minimalist spa vanity with clean open negative space on the left third for headline overlay.
[Camera & Framing] Tight commercial product close-up at a slightly low 15-degree hero angle, shot on an 85mm lens at f/3.2, razor-sharp focus on the bottle texture and droplets with soft creamy background bokeh, 4:5 vertical aspect ratio.
[Mood, Style, Texture & Lighting] Mood: serene, tactile luxury skincare. Style: high-end commercial studio editorial photography, warm neutral earth palette with subtle fine organic grain. Texture: porous matte travertine pitting, frosted glass translucency, crisp metallic specular highlights on the gold collar, glistening water beads. Lighting: warm 3800K late-afternoon sunlight streaming through a tall side window at 45 degrees camera-left as the key light, casting long soft-edged diagonal shadows to the right and glowing amber caustic reflections through the serum onto the stone; soft white bounce fill from camera-right keeping shadows open and gentle, plus faint cool 5600K ambient skylight overhead.
[Constraints] No text overlays, no watermarks, no extra logos, accurate straight bottle geometry.
```

### 2. Fine Jewellery Macro (Luxury Commercial — 1:1)
```text
[Subject] A handcrafted 22k gold and uncut diamond pendant necklace draped naturally over a dark sculpted stone pedestal, catching sharp pinpoint sparkles across the facets.
[Environment] Deep matte charcoal-black basalt stone surface with a subtle curved shadow backdrop and zero clutter, creating a timeless museum-like luxury stage.
[Camera & Framing] Extreme macro close-up at a 30-degree elevated tabletop angle, shot on a 100mm macro lens at f/5.6 so the entire pendant and adjacent chain links stay razor sharp while the rear stone falls into velvety darkness, centered composition with breathing room at top, 1:1 square aspect ratio.
[Mood, Style, Texture & Lighting] Mood: opulent, intimate heritage luxury. Style: high-craft jewellery studio photography, rich deep shadows and luminous gold midtones. Texture: micro-hammered satin gold finish, crisp diamond facet refractions, rough matte basalt stone grain. Lighting: focused small softbox key light positioned high at 60 degrees camera-left for controlled soft gradients across the gold, paired with a tiny bare-bulb hard accent light from 35 degrees camera-right to ignite crisp pinpoint star-like speculars on the diamonds, and black negative-fill flags on both sides to carve deep sculpted reflections into the metal; neutral-warm 4500K color temperature.
[Constraints] No hands, no text, no watermarks, physically accurate metal reflections and chain links.
```

### 3. Fashion / Apparel Editorial Lifestyle (Meta / IG Ad — 4:5)
```text
[Subject] A confident South Asian woman in her late 20s wearing a handwoven ivory and indigo cotton-linen kurta set, mid-stride turning slightly toward the camera with a relaxed natural smile, fabric catching gentle movement.
[Environment] Sunlit heritage courtyard veranda with warm lime-washed plaster arches, patterned cement floor tiles, terracotta planters in the soft midground, and dappled leaf shadows across the background wall.
[Camera & Framing] Three-quarter lifestyle fashion shot at eye-level, shot on an 85mm prime lens at f/2.2, subject positioned on the right third using rule of thirds with clean sunlit plaster wall on the left for ad copy, crisp focus on eyes and woven fabric texture with soft architectural bokeh, 4:5 vertical aspect ratio.
[Mood, Style, Texture & Lighting] Mood: effortless, warm artisanal elegance. Style: modern editorial lookbook photography, natural medium-format film color grading with true-to-life skin tones and rich indigo depth. Texture: visible handloom slub weave in the cotton-linen fabric, natural skin pores and flyaway hair catching sunlight, weathered lime-plaster wall texture. Lighting: warm 4000K golden-hour sunlight entering from back-left at 120 degrees as a glowing rim light through her hair and shoulder, balanced by broad soft open-shade bounce light from camera-front-right illuminating her face and the fabric weave evenly with gentle, flattering shadow falloff.
[Constraints] Natural anatomy and hands, authentic unretouched fabric creases, no text overlays, no watermarks.
```

### 4. Food & Beverage Commercial (Social / Ad — 9:16)
```text
[Subject] A tall crystal glass of iced cold-brew coffee mid-pour as silky oat milk swirls downward in dramatic marbled ribbons, ice cubes clinking near the rim with tiny splashes frozen in mid-air.
[Environment] Placed on a dark weathered oak café bar counter with scattered roasted coffee beans in the foreground and softly blurred warm brass espresso bar fixtures in the deep background.
[Camera & Framing] Tight eye-level action close-up, shot on a 50mm lens at f/2.8 with fast shutter freezing the liquid splash and milk ribbons cleanly, centered hero framing with clean dark negative space in the upper quarter for Reels/Story hook text, 9:16 vertical aspect ratio.
[Mood, Style, Texture & Lighting] Mood: refreshing, indulgent café craft. Style: high-speed commercial beverage photography, rich espresso browns and creamy highlights. Texture: icy condensation droplets running down the glass, crisp translucent ice edges, glossy milk swirl gradients, rough wood grain on the counter. Lighting: tall vertical strip-box key light from 90 degrees camera-left creating a clean crisp vertical specular reflection along the glass edge, strong warm 3600K backlit kicker from directly behind-right glowing through the amber coffee liquid, and soft negative fill on camera-right for rich dimensional contrast.
[Constraints] Realistic liquid physics, no text, no logos, no distorted glass rim.
```

### 5. SaaS / Modern Workspace Editorial (Blog Hero — 16:9)
```text
[Subject] A sleek silver aluminum laptop open at a slight three-quarter angle on a clean workspace, beside a ceramic espresso cup and a matte linen notebook with a brass pen.
[Environment] Pale Scandinavian bleached-oak desk beside a tall steel-framed studio window, soft out-of-focus architectural concrete wall and indoor ficus plant in the background, generous uncluttered negative space on the left half for headline typography.
[Camera & Framing] Medium tabletop shot from a 25-degree elevated angle, shot on a 50mm lens at f/3.5, crisp focus on the laptop edge and ceramic cup with gentle depth falloff across the background, 16:9 widescreen aspect ratio.
[Mood, Style, Texture & Lighting] Mood: calm, focused modern productivity. Style: clean Scandinavian editorial commercial photography, restrained neutral palette with crisp blacks and warm wood tones. Texture: anodized brushed aluminum sheen, fine matte ceramic glaze, natural oak wood grain, woven linen notebook cover. Lighting: soft diffused 5200K morning daylight pouring through a large window at 45 degrees camera-right, casting long soft-feathered shadows toward camera-left, with subtle ambient room bounce keeping the dark tones clean and airy.
[Constraints] Blank or softly blurred abstract screen (add real product UI screenshot in post), no garbled UI text, no watermarks.
```

---

## Quick Reference Tables

### Camera & Lens Cheat Sheet
| Lens / Setting | Visual Effect | Best For |
|----------------|---------------|----------|
| **24–35mm, f/4** | Wide spatial context, dynamic depth | Environmental lifestyle, interiors, wide banners |
| **50mm, f/2.8** | Natural perspective, balanced separation | Tabletop, cafés, everyday lifestyle ads |
| **85mm, f/2.0–f/3.2** | Flattering compression, creamy bokeh | Product heroes, fashion portraits, skincare |
| **100mm Macro, f/5.6** | Extreme micro-texture & detail | Jewellery, droplets, fabrics, cosmetics swatches |
| **90° Overhead, f/8** | Graphic flat-lay, edge-to-edge sharpness | Bundles, kits, food spreads, brand flat-lays |
| **15° Low-Angle Hero** | Makes product feel iconic & premium | Flagship product launches, bottles, sneakers |

### Lighting Source & Direction Cheat Sheet
| Setup | Source + Direction | Shadow & Specular Behavior | Best For |
|-------|--------------------|----------------------------|----------|
| **Window Key + Bounce** | Diffused side window 45° left + white bounce right | Soft feathered shadows right, natural wrap | Skincare, lifestyle, editorial, D2C |
| **Strip-Box + Backlit Rim** | Tall vertical strip-box 90° left + backlit kicker behind | Crisp vertical glass specular + glowing liquid | Beverages, glass bottles, perfumes |
| **Hard Sun + Gobo** | Direct low sun 45° left through blinds/leaves | Crisp patterned shadow edges, high warmth | Summer fashion, outdoor/Mediterranean vibe |
| **Overhead Softbox + Negative Fill** | Large diffused overhead softbox + black flags left/right | Soft top gradient + dark sculpted metal edges | Luxury jewellery, watches, hardware |
| **Warm Key / Cool Fill** | 3400K tungsten/golden key left + 5800K ambient right | Cinematic color contrast, rich depth | Evening lifestyle, moody food, drama |

---

## Model-Specific Tips

### Google Flow / Gemini Image ("Nano Banana" / Nano Banana Pro)
- Best all-around default for commercial product & lifestyle creatives, multi-image reference sheets, and in-place edits.
- Responds exceptionally well to natural-language photography briefs written in complete sentences (the 4-pillar structure above).
- Always attach `product-reference-sheet` or `character-reference-sheet` as ingredients when consistency matters.
- Can handle short headlines (3–5 words), but overlay body copy and logos in Figma/Canva for agency-grade typography.

### Flux (Black Forest Labs — Pro 1.1, Kontext, Dev, Schnell)
- **Multi-image reference & Kontext** excel at photorealism and brand consistency across campaign batches.
- Pair strong lighting/camera language with concrete texture cues; avoid buzzword spam ("8k masterpiece trending on artstation").
- Use Flux Dev/Schnell for quick composition tests, Flux Pro 1.1 for finals.

### Ideogram 3.0
- Industry-leading text rendering for posters, banners, and graphic ads that need 3–5 words of stylized typography baked in.
- Still apply the 4-pillar structure for the visual scene + explicit negative space where the headline sits.

### GPT Image (`gpt-image-1` / ChatGPT Images)
- Strong instruction-following for detailed multi-element briefs and iterative edits.
- Specify "no automatic style exaggeration" or exact camera/lighting physics so it doesn't drift into glossy stock-photo look.

### Midjourney v7
- Highest artistic/editorial mood for concept exploration (`--style raw` for realistic commercial photography, `--ar 4:5` etc.).
- Manual web/Discord workflow (no official API).

---

## Common Prompt Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|-----|
| "Studio lighting" or "natural lighting" alone | Generic, flat, AI-looking result | Name exact **source**, **direction**, **shadow falloff**, and **color temp** |
| Missing lens & camera angle | Random distortion and amateur framing | Specify shot size, angle, focal length (e.g., 85mm f/2.8), and aspect ratio |
| Buzzword filler ("ultra realistic 8k masterpiece") | Adds plastic sheen instead of realism | Describe real **textures** (pores, linen weave, condensation, stone grain) |
| Long paragraphs of text inside the image | Garbled typography | Leave explicit **negative space** and add copy/logos in Figma/Canva |
| Requesting real UI screenshots from AI | Hallucinated broken interfaces | Generate clean blank/blurred device or capture real 2x screenshots |
| Generating a client product from text alone | Logo/cap/color drift | Build a `product-reference-sheet` first and pass it as a reference |

---

## Aspect Ratios Quick Reference

| Use Case | Ratio | Pixels | Notes |
|----------|-------|--------|-------|
| Instagram / Meta Feed Ad | 4:5 | 1080x1350 | Highest feed real estate |
| Instagram / Meta Square | 1:1 | 1080x1080 | Classic carousel / catalog |
| Stories / Reels / Shorts | 9:16 | 1080x1920 | Keep top 14% & bottom 20% UI-safe |
| Blog Hero / OG Image | 1.91:1 | 1200x630 | Universal web & link preview |
| Full-Width Website Hero | 16:9 | 1920x1080 | Desktop hero banner |
| LinkedIn Cover | 4:1 | 1584x396 | Personal banner |
| Product Hunt Gallery | 5:3 | 1270x760 | Launch gallery |

---

## Cost & Batch Workflow Optimization
1. **Lock direction cheap:** test 3–4 lighting/framing directions on a fast tier first.
2. **Lock references:** use `product-reference-sheet` + `character-reference-sheet` before scaling a batch.
3. **Reuse winning prompt templates:** keep Camera + Lighting + Style locked and swap only Subject/Props across SKUs.
4. **Post-process in design tools:** add headlines, prices, badges, and logos in Figma/Canva rather than regenerating to fix a typo.
