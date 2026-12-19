---
name: "Realistic Touch"
description: "Use when generating or refining photorealistic images, AI avatars, UGC selfies, lifestyle portraits, or real-world product photography so the output looks captured on a real camera or iPhone rather than plastic or AI-generated."
---
# Realistic Touch — Photorealism Prompting Skill

Use this skill whenever generating or refining **photorealistic images, AI avatars, UGC selfies, lifestyle portraits, or real-world product photography** so the output looks captured on a real camera or iPhone — never plastic, airbrushed, or AI-generated.

Pairs directly with the 4-pillar commercial image prompt structure (**Subject**, **Environment**, **Camera & Framing**, **Mood / Style / Texture / Lighting**).

---

## The 8 Realism Layers

Build every photorealistic prompt by pulling concrete choices from all 8 layers below (never leave the generator to guess):

### 1. Core Photorealism Triggers (Required Base)
Always anchor the prompt with 2–3 explicit realism triggers:
- `photorealistic`, `real-world photography`, `cinematic realism`, `lifelike details`, `natural imperfections`, `true-to-life textures`, `realistic skin / materials / surfaces`, `visually indistinguishable from real-life photography`

### 2. Camera & Lens Optics (Makes or Breaks Realism)
Pick ONE real camera system + lens behavior that matches the shot:
- **Camera style:** `full-frame DSLR photography`, `mirrorless camera`, `cinematic film still`, `documentary-style photography`, `street photography`, `studio portrait photography`, OR for raw UGC: `real iPhone Pro camera`, `raw unedited smartphone selfie`
- **Lens & optics:**
  - `24mm wide-angle smartphone lens` (candid iPhone / UGC look, deep natural DOF)
  - `35mm prime lens` (most natural everyday cinematic realism, e.g. `at f/1.8`)
  - `50mm lens` (natural human-eye perspective)
  - `85mm portrait lens` (flattering tight faces)
- **Optical cues:** `shallow depth of field`, `natural bokeh`, `authentic optical depth`, `natural lens falloff`, `gentle edge softness`, `sharp focus on the eyes`

### 3. Real-World Lighting (No Fantasy Glow)
Specify physical light source, direction, shadow quality, and color temperature:
- **Use:** `natural light`, `soft window light`, `soft natural daylight with realistic shadows`, `golden hour sunlight`, `overcast daylight`, `practical lighting`, `studio softbox lighting`, `subtle rim light`, `light wrap`, `bounce light`, `soft ambient occlusion`, `realistic shadow falloff`
- **Avoid (unless explicitly requested):** `neon glow`, `magical light`, `fantasy lighting`, `overly dramatic studio rim rigs`

### 4. Texture & Micro-Imperfections (Kills Plastic AI Skin)
Explicitly call out real-world micro-details and slight wear so the model does not airbrush surfaces:
- **Skin & hair:** `visible skin pores`, `skin micro-details`, `faint blemishes` *(only when the subject actually has them — otherwise prompt clean, naturally even-toned skin with genuine fine pores, micro-grain, and subtle natural sheen so the model does not invent freckles or spots)*, `subtle redness`, `light eye bags`, `natural oiliness / realistic skin shine`, `individual hair strands`, `natural fingernails and hand creases`
- **Materials & surfaces:** `high-detail textures`, `realistic surface detail`, `fabric grain / weave / fibers`, `natural wrinkles and folds`, `dust, fingerprints, smudges, scratches, and slight wear`, `tactile materials`
- **Rule:** Always state `nothing looks airbrushed, plasticky, or artificially clean`.

### 5. Color & Tone Control (Realism = Restraint)
Use controlled, photographic color language:
- **Use:** `natural color grading`, `neutral and photographic color balance`, `true whites`, `natural skin tones`, `muted tones`, `earthy color palette`, `realistic contrast`, `soft highlights that roll off smoothly with no clipping`, `deep shadows that retain detail instead of crushing`
- **Avoid:** `hyper-saturated`, `neon`, `cartoon colors`, `artificial HDR`

### 6. Photographic Composition
Think like a candid photographer, not a stock-photo studio:
- `rule of thirds`, `eye-level shot`, `candid moment`, `unstaged composition`, `natural framing`, `foreground / background separation`, `direct conversational eye contact`

### 7. Grain & Final 10% Capture Quality
Add subtle real-camera capture texture so it feels photographed rather than rendered:
- **Cinematic DSLR / mirrorless:** `fine cinematic film grain`, `subtle sensor noise in the shadows`, `clean but not overly polished`
- **Raw iPhone / UGC:** `natural phone camera sharpness`, `slight digital noise`, `raw unfiltered UGC aesthetic`, `zero artificial beauty retouching`

### 8. Mandatory Negative Protections
Include clear exclusions at the end of every prompt to protect realism:
- `No cartoon style, no CGI, no 3D render, no game engine, no illustration or digital painting, no plastic skin, no airbrushing, no unrealistic/fantasy lighting, no text, no logos, no watermarks.`

---

## 2-Step Prompt Expansion Workflow

1. **Draft the concise base prompt** combining Subject + Context + core realism triggers (camera/lens, natural lighting, textures/imperfections, grain, color restraint).
2. **Expand into dense photographic detail** before generating — describe exact physical light behavior (highlights, shadow falloff, bounce light, ambient occlusion), micro-textures (pores, fabric weave, slight wear), lens optics (focal length, aperture/DOF, focus point), and neutral color science.

---

## Proven Reference Prompt Templates

Use these 4 templates as calibration benchmarks for density, texture, and photographic language:

### Template A — Cinematic 35mm DSLR Portrait
> Ultra-realistic, true-to-life cinematic photography of [subject] captured as if shot on a full-frame professional DSLR with a 35mm prime lens at f/1.8, using natural midday sunlight filtered through the atmosphere, creating physically-accurate soft highlights and deep realistic shadows. The image exhibits authentic optical depth of field with natural lens falloff, subtle background bokeh, and gentle edge softness, while the main subject remains razor-sharp. Surfaces show real-world micro-texture including skin pores, fabric weave, dust, fingerprints, smudges, scratches, and slight wear — nothing looks airbrushed or artificially clean. Lighting behaves realistically with light wrap, bounce light, and soft ambient occlusion, producing dimensional depth and grounded presence. Color grading is neutral and photographic with true whites, natural skin tones, and slight warm daylight bias, avoiding oversaturation or artificial HDR. There is fine cinematic film grain and sensor noise in the shadows, preserving organic realism. Highlights roll off smoothly with no clipping, and blacks retain detail instead of crushing. Visually indistinguishable from real-life photography; no cartoon, no CGI, no 3D render, no plastic skin, no text or watermark.

### Template B — Raw iPhone Pro UGC Mirror Selfie
> Ultra-realistic, close-up front-facing smartphone selfie of [subject] standing in a modern, softly lit interior, captured as if filmed on a real iPhone Pro front camera. Natural casual creator pose with realistic hand posture and phone edges visible. Lighting comes from practical warm indoor fixtures, creating soft facial highlights, realistic skin shine, and gentle light bloom in reflections. Skin shows real-world micro-detail including pores, faint blemishes, subtle redness, and natural oiliness — nothing airbrushed or plasticky. Clothing shows visible fabric fibers, folds, and natural wrinkles. Authentic reflections, slight glare, and natural phone-camera depth. Raw, unfiltered UGC aesthetic with natural phone camera sharpness, slight digital noise, and zero artificial beauty retouching — indistinguishable from a real photo taken by a real person.

### Template C — Natural Morning Light iPhone Selfie
> Ultra-realistic close-up selfie of [subject], soft natural morning light through sheer curtains, phone held at arm's length, natural skin texture with faint imperfections and light under-eye shading, natural hair strands, cozy lived-in room softly blurred behind, raw iPhone selfie look, no beauty filter, unstaged composition, visible skin pores and fabric grain, subtle digital sensor noise. No cartoon, no fantasy lighting, no plastic skin, no text or watermark.

### Template D — Cinematic 35mm UGC Product Demo / Creator Shot
> Ultra-realistic, cinematic UGC portrait of [subject] framed from the waist up in a bright, modern apartment room, facing forward with direct eye contact and a calm, confident, conversational expression as if speaking to their audience. Natural skin texture with visible pores, slight redness, and natural glow — no airbrushing. Clothing shows visible fabric tension, weave, and natural folds; hands show natural creases and fingernails. Soft natural daylight streams through large windows, creating gentle facial highlights, realistic shadow falloff, and warm ambient bounce light across the room. Captured on a real full-frame camera with a 35mm lens at a wide aperture, authentic optical depth, crisp focus on the subject's eyes, neutral photographic color grading with warm daylight tones, fine film grain, and subtle sensor noise in the shadows. No CGI, no 3D render, no plastic skin, no artificial HDR, no text or watermark.

---

## Quality Check Before Sending Any Realistic Image
- Does skin show natural pores/texture instead of smooth airbrushed plastic?
- Does lighting match one believable real-world source with realistic shadow falloff?
- Are camera optics and depth of field physically consistent with the claimed camera (iPhone vs 35mm/85mm DSLR)?
- Are there zero stray logos, watermarks, or over-saturated artificial colors?
