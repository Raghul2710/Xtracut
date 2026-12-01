# Cinematic asset manifest (Higgsfield)

All of these were generated on 1 Dec 2026 in the Higgsfield workspace. The references were the brand-book mood frames (BB p1, p21, p22, p23), uploaded as image references. Nothing here contains generated text, logos, client imagery or results.

Two tracks, as requested:
- **HIGGS_DESIGN** (creative stills and scenes): the first and last frames, made with `gpt_image_2_6` (high quality, 2k) and `seedream_5_5` (preserving edits).
- **HIGGS_DEV** (technical motion and web delivery): videos made with `seedance_2_5` (omni-reference, locked start and end frames, 1080p, silent), then converted with ffmpeg into indexed WebP sequences, H.264/VP9 web video and posters.

Masters are in `assets-src/higgsfield/`, which is gitignored. Web deliverables are in `public/media/`.

## 01 · Hero: the extra slice (scroll-scrubbed)

| Deliverable | File | Spec |
|---|---|---|
| Last frame / desktop master still | `assets-src/higgsfield/hero-end.png` | 1744×2336, job `f33adeec-b98f-45f0-92f9-0f85796fff5b` |
| First frame | `assets-src/higgsfield/hero-start.png` | 1760×2352, job `cacec0db-8618-4a7a-b411-4f3084caf7f1` (edit of the last frame, loaf untouched) |
| Master video | `assets-src/higgsfield/hero.mp4` | 1248×1664, 5 s, 24 fps, HEVC, job `7e2fab52-c85d-4051-a096-1781f9b8a452` |
| Scroll sequence | `public/media/hero/frames/f000–f090.webp` | 91 frames, 900×1200, q78, 2.2 MB total |
| Posters | `public/media/hero/poster-start.webp`, `poster-end.webp` | 1200 wide. Start = LCP image; end = reduced-motion state |
| Web video | `public/media/hero/hero.mp4` | H.264 900×1200 (fallback, not used by default) |
| Mobile portrait | Same 3:4 sequence, cover-cropped at 4:5 | |

## 01b · Phase 2 hero film (scroll-controlled, current)

Generated 1 Dec 2026, after the UI was approved. Native widescreen and vertical formats, locked camera: four orange slices land on the untouched loaf, then one slice lifts away. GSAP ScrollTrigger drives playback (`src/components/brand/useScrollScrub.ts` → `HeroMedia` mode `sequence`).

| Deliverable | File | Spec |
|---|---|---|
| Desktop end keyframe | `assets-src/higgsfield/phase2/wide-end.png` | 16:9, `gpt_image_2_6`, job `0632dde0-6a10-4845-9028-7ca9cc8eb480` |
| Desktop start keyframe | `assets-src/higgsfield/phase2/wide-start.png` | `seedream_5_5` edit, job `3bc7b4e0-b4b0-4741-97ea-af9a546225ce` |
| Desktop master video | `assets-src/higgsfield/phase2/wide.mp4` | 1920×1080, 8 s, `seedance_2_5`, job `578c44e1-9122-420b-afbb-28ffc6b5a849` |
| Desktop scroll sequence | `public/media/hero2/wide/frames/f000–f120.webp` | 121 frames, 1600×900, 2.0 MB |
| Desktop posters | `public/media/hero2/wide/poster-start.webp` (LCP, preloaded), `poster-end.webp` (reduced motion) | 1920 wide |
| Mobile end keyframe | `assets-src/higgsfield/phase2/tall-end.png` | 9:16, job `af078e78-2b52-4fbc-ab27-c183d350ac6c` |
| Mobile start keyframe | `assets-src/higgsfield/phase2/tall-start.png` | job `a2387bea-d366-4bc3-9664-ac514bd32691` |
| Mobile master video | `assets-src/higgsfield/phase2/tall.mp4` | 1080×1920, 8 s, job `54762060-0099-4eb1-b679-1580384fc58c` |
| Mobile scroll sequence | `public/media/hero2/tall/frames/f000–f079.webp` | 80 frames, 720×1280, 2.8 MB |
| Mobile posters | `public/media/hero2/tall/poster-start.webp`, `poster-end.webp` | 1080 wide |

Note: the vertical video came back framed about 1.5× closer than its keyframes (the loaf base sits at 93% of the frame). On phones it is shown as a centred "field" box at 63% of the hero height, with its edges fading into the sampled backdrop colour (#1630d9).

Phase 2 credits: 263 (balance went from 7,589.77 to 7,326.77). The phase-1 hero sequence was deleted from `public/`; only `media/hero/poster-end.webp` remains, used in the services panel.

## 02 · Revenue leak: reception scene (scroll-scrubbed)

| Deliverable | File | Spec |
|---|---|---|
| Last frame / master still | `assets-src/higgsfield/leak.png` | 2688×1520, job `5b64a04f-6933-4a25-945f-bcf9be6dc67c` |
| First frame | `assets-src/higgsfield/leak-start.png` | job `4fca2193-3989-4709-b6d9-94535f1c9bbd` (papers and crack removed) |
| Master video | `assets-src/higgsfield/leak.mp4` | 1920×1080, 6 s, job `d1a81809-ee87-4e24-bbd4-bc993c53fcd4` |
| Scroll sequence | `public/media/leak/frames/f000–f090.webp` | 91 frames, 1600×900, q74, 2.1 MB total, lazy-loaded near the section |
| Desktop poster | `public/media/leak/poster.webp` | 1920 wide |
| Mobile portrait poster | `public/media/leak/poster-mobile.webp` | 3:4 crop centred on the desk and the leak |
| Web video | `public/media/leak/leak.mp4` | H.264 1600×900 |

## 03 · Museum of old marketing (muted video, plays once in view)

| Deliverable | File | Spec |
|---|---|---|
| Master still | `assets-src/higgsfield/museum.png` | 2688×1520, job `bea02554-5432-4d75-bc2b-43cb87315b26` |
| Master video | `assets-src/higgsfield/museum.mp4` | 1920×1080, 6 s, close-up then pull-back, job `6450b8a9-ea5c-4305-8f8f-3583b3ba6ebf` |
| Web video | `public/media/museum/museum.webm` (265 KB), `museum.mp4` (600 KB) | 1600 wide, muted, `preload="none"` |
| First and last frame | `public/media/museum/first.webp`, `last.webp` | Poster, and the reduced-motion state |
| Desktop and mobile poster | `public/media/museum/poster.webp`, `poster-mobile.webp` | |

## 04 · Founder portrait ("behind the subject"): not produced

Needs an approved photograph. A real person's identity must not be generated.

## Credits used

281 credits (balance went from 7,870.77 to 7,589.77): 3 stills, 2 edits and 3 videos at 80 credits each.
