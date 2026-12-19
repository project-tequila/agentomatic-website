---
name: meta-reel-upload
description: Use when posting anything directly to Instagram and/or a Facebook Page for Agentomatic (or another business, with its own credentials) through the Graph API with that business's Meta access token: a video Reel, a single image, an image carousel, or a text-only post (Facebook only). No browser, no public file host.
---
# Meta direct post (any account, any post type)

Posts straight to an Instagram professional account and/or a Facebook Page with `meta_post.py` in this folder. Reusable across businesses: you pass the token, the target accounts, the media and the caption.

## Inputs
- **Meta access token** `--token-file`: a file with that business's token (scopes: `instagram_content_publish`, `instagram_basic`, `pages_manage_posts`, `pages_read_engagement`, `pages_show_list`). Read in-script only; never print it or paste it in chat.
- **Where** `--ig-id` (Instagram account ID) and/or `--page-id` (Facebook Page ID). Find them with that business's Meta connector in `.cursor/mcp.json` (`meta_list_pages`).
- **What** `--media` with zero or more local files: none gives a text post; one .mp4/.mov gives a Reel; one image gives a photo post; 2 to 10 images give a carousel on IG and a multi-photo post on FB. If the founder sends files, save them into the business's posts folder first.
- **Caption / text** `--caption-file`: the exact approved text.

## Rules
- Instagram can't publish text-only posts. Those go to Facebook only, and the script says IG was skipped.
- Images going to IG also need `--page-id`, because they are uploaded unpublished to the Page first and IG pulls them from Meta's own URL.
- Reels: 9:16 H.264/AAC MP4, up to 90 s. Images: JPG works best (IG rejects some PNG/WebP; convert if it errors).

## Steps
1. The founder approves the exact media and exact caption, both shown in chat. No approval, no post.
2. Use the token and IDs for THAT business only. Never cross businesses.
3. Dry run with `--dry-run`. It shows the post type, Page name and latest IG post. If the latest caption is the same, it's already posted, so stop.
4. Run once for real. If one platform failed, check it didn't post, then re-run with only the failed platform's ID.
5. Send the founder the live links straight away with the IST time, then log it.

Example: `python3 meta_post.py --token-file <path-to-agentomatic-meta-token.txt> --ig-id <AGENTOMATIC_IG_ID> --page-id <AGENTOMATIC_PAGE_ID> --media reel.mp4 --caption-file caption.txt --dry-run`

## Known accounts (IDs only; tokens stay in a local secrets file, never in this repo)
- Agentomatic: its own token and IDs from the Agentomatic Meta connector. Never use another business's token or IDs.
