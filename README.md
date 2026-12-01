# Xtracut homepage

A scroll-driven, single-page homepage for Xtracut: **a revenue partner, paid on growth.**
The visual system follows *Xtracut Brand Book V1 (Oct 2026)*. The section flow and motion follow the master brief.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, client build, pre-render header + hero into dist/index.html
npm run preview    # serve dist/
```

Optional: set `VITE_ENQUIRY_ENDPOINT` to an HTTPS endpoint that accepts a JSON POST, and the enquiry form will submit there. Without it, the form opens the visitor's email app addressed to Prem@xtracut.com. It never shows a fake "sent" message.

## Stack

React 19, TypeScript and Vite 8, with Tailwind 4 holding the brand tokens in `src/index.css`.
Fonts are Manrope and IBM Plex Mono, self-hosted via Fontsource.

Motion comes from the Motion Studio library mix (motion level 4):

| Effect | Library component |
|---|---|
| Every heading (word-by-word landing: faint and blurred, then sharp) | Magic UI `TextAnimate` with the shared `wordLand` variants (`src/components/brand/text.tsx`) |
| Lead copy | Magic UI `TextAnimate` (slide up) |
| Truliv Voice AI demo (spoken enquiry → transcript → visit booked) | `src/components/ui/glyph-mound-voice-input.tsx` |
| Staggered rows, card and media fades | React Bits `FadeContent` (GSAP ScrollTrigger) |
| SRM "photo lives in the number" (once a photo is supplied) | React Bits `MaskedHeading` (GSAP) |
| Client rail | Magic UI `Marquee` (pauses on hover, static with reduced motion) |
| Header progress bar | Motion Primitives `ScrollProgress` |
| Hero frame scrub, leak scrub, chart build, image reveals | Motion `useScroll` / `useTransform` / `animate` (no pinning) |
| Service image swaps, menu, accordions, form steps | Motion `AnimatePresence` |

### Hero media (phase 2 ready)

`src/components/brand/HeroMedia.tsx` is the hero background. It takes separate desktop and mobile sources and four modes: `poster`, `video`, `scroll-video` and `sequence`. Reduced motion always shows the poster. Playback follows a Motion `progress` value, so phase 2 can drive it from GSAP ScrollTrigger:

```ts
ScrollTrigger.create({ trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (st) => progress.set(st.progress) })
```

**Phase 2 (live):** the hero is a pinned scroll film, 400vh on desktop and 320vh on mobile. `useScrollScrub` lazy-loads GSAP ScrollTrigger on the first scroll, touch or key press (or when the browser is idle). It drives a scrubbed progress value that plays the Higgsfield frame sequence: 121 widescreen frames on desktop, 80 vertical frames on mobile. Along the way the copy shows the headline → 01 Your base → 02 The extra → 03 Our slice → "Your loaf. Our slice." Reduced motion shows the final poster with no pin. See `docs/asset-manifest.md` §01b.

## Structure

```
src/content/site.ts        all approved copy, numbers and sources
src/sections/*.tsx         one file per homepage section
src/components/brand/      Logo, SectionLabel, SourceLine, ButtonLink, BrandIcon, AnimatedHeading, Reveal, Lead, FrameSequence
src/components/ui/         installed provider components
public/media/              Higgsfield scenes (frame sequences, videos, posters)
docs/content-inventory.md  sources, verified numbers, open items before publishing
docs/asset-manifest.md     Higgsfield jobs and deliverables
.motion-studio/            build plan, build report, design history
```

Read **docs/content-inventory.md → Open items** before publishing. Several approved assets (the SRM campus photo, partner badges, the Truliv reporting period) are still needed.
