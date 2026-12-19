---
name: product-reference-sheet
description: Use when a product from a link or other source will appear in an AI ad, image or video and you need a complete photo-real product reference sheet in Google Flow built from every product photo and every product detail on the source, so nothing is missed.
---
# Product reference sheet (Google Flow)

Build this BEFORE any video generation that features the product.

## Inputs
Product link or source, the variant to feature, and the Flow project and account.

## 1. Collect every photo
- Pull EVERY product image at its largest resolution: the gallery, every colour variant, zoom shots, 360 frames, lifestyle images, feature or A+ panels, packaging, and what's in the box. Also check the page's JSON (Shopify `/products/<handle>.json`, og:image, JSON-LD, srcset) for images the visible gallery hides.
- If the source has only a few photos, add photos of the SAME model from the brand's own site or official marketplace listings.
- Save them to `<project>/ref/`, numbered, with a `ref/INDEX.md` listing each file's source URL, variant and view. Flag any missing views.

## 2. Collect every text detail
Save `product-info.md`, quoting the source wherever possible. It covers:
- The name, model, brand, price and MRP, and every variant.
- The full description, every bullet and every spec row.
- Materials, dimensions and weight, and what's in the box.
- Every claim with a number, and any text printed on the product.
- The source URL and the date.

Read the text inside feature images as well. Never invent a spec, and label anything estimated as an estimate.

## 3. Visual description
Write `product-sheet.md`. It covers:
- Shape and proportions.
- The material, colour (with hex values) and finish of every surface.
- Every logo and print: the exact text, its position and its size.
- Buttons, LEDs, seams, textures, and how the product opens.

End it with a PROMPT BLOCK paragraph that can be pasted into prompts.

## 4. Build the sheet in Google Flow
- Get the user's approval before spending any credits.
- Use the best real photos as ingredients, plus the prompt block, to generate a labelled, photo-real reference sheet on a neutral studio background with consistent lighting and no other brands. It needs:
  - front, back, left, right, top and three-quarter views
  - open or in-use views
  - macro close-ups of the logo, the materials and the key details
- Compare every panel with the real photos for shape, colour, logo placement and proportions, and regenerate any panel that's wrong.
- Save it in Flow as `<Brand> <Product> Sheet` and download a copy to `<project>/sheet/`.

## 5. Use it
- In every video prompt, use the saved sheet (never a single raw photo) as the product ingredient, together with the prompt block.
- Report back:
  - the sheet's name in Flow and the path of the local copy
  - how many photos were found
  - any views or details the source was missing
