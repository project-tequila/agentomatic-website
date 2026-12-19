---
name: character-reference-sheet
description: Use when a person or character will appear in AI ads, images or videos and you need a very detailed photo-real character reference sheet in Google Flow (full-body turnaround plus close-ups of every facial feature) so the character stays identical across generations.
---
# Character reference sheet (Google Flow)

## Inputs
A brief for an original character, or a source photo the user has the rights to use. Flow often blocks photos of real people in video, so prefer original characters. You also need the campaign wardrobe and the Flow project and account.

## 1. Character bible
Write `character.md` with the name and version (`Name – Role v1`), then describe in detail:
- **Basics:** age, ethnicity, skin tone and undertone, height, build and face shape.
- **Eyes:** shape, colour, lids and lashes.
- **Eyebrows:** shape, thickness and arch.
- **Nose:** bridge, tip and nostrils.
- **Lips:** shape, fullness and colour.
- **Rest of the face:** cheekbones, jaw, chin, ears, teeth and smile.
- **Skin:** pores, and the exact positions of any freckles, moles or scars.
- **Facial hair.**
- **Hair:** colour, length, texture, parting and hairline.
- **Hands and nails.**
- **Posture.**
- **Wardrobe and accessories.**

End with a PROMPT BLOCK paragraph to paste into prompts.

## 2. Build the sheet in Google Flow
Get the user's approval before spending any credits. Make the sheet photo-real, on a neutral grey studio background with even soft light, the same outfit throughout, and labelled panels:
- **Full body:** front, back, three-quarter left, three-quarter right, and left and right profile, in a relaxed neutral stance.
- **Head:** front, three-quarter left and right, both profiles, and the back of the head.
- **Close-ups:**
  - both eyes, and each eyebrow
  - the nose, from the front and the side
  - the lips, neutral and smiling with teeth showing
  - the ears
  - the hairline and hair texture
  - the skin texture, showing its marks
  - the hands, front and back
- **Expressions:** neutral, smiling, laughing, confident and surprised.

If any panel drifts (a different face, eye colour or mark position), regenerate it.

## 3. Check and save
- Check every panel against `character.md`, and check that the face is identical in every panel.
- Save the character in Flow's Characters tab as `Name – Role vN`. Bump the version rather than reusing a name, so there are never duplicates. Download the panels to `<characters>/<name>/`.
- Run one short test video with the character. If Flow blocks it in video, record that.

## 4. Use it
- Use the saved character as the ingredient in every prompt, together with the prompt block.
- Report back:
  - the character's name in Flow and the local folder
  - any panels that failed or were blocked
