# Professional Typography & Motion Graphics + AI Auto Content Engine
## Technical Implementation Proposal

Date: 2026-12-09
Status: proposal for owner approval. No implementation, paid API, or frozen-MVP change authorised.

## 1. Baseline

- Frozen MVP commit: `3c4a560b8ecf6e4b71b9d79e070a846508b1ea8f`.
- Browser workflow passed. Owner reported Android rendering/download test passed on 2026-12-09.
- Current export: FFmpeg concat/crop/scale, fixed `drawtext` hook/subtitles/CTA, music mix,
  H.264/AAC MP4.
- Current Remotion: static hook/CTA composition proof only; fixed 150-frame clip sequences;
  not connected to dashboard export and no dynamic subtitles/callouts.

## 2. Feasibility verdict

| Route | Strengths | Limits | Recommendation |
|---|---|---|---|
| FFmpeg drawtext | Proven, fast, already in MVP | Fixed styling, weak layering/animation, no bubble shapes/gradients/callout system, preview mismatch risk | Keep frozen MVP and simple fallback only |
| FFmpeg ASS/libass | Timed styled subtitles, outline/shadow, positioning, karaoke/word highlight, fast burn-in | Bubble/sticker/pointer layouts cumbersome, gradient/layer effects limited, separate preview path | Fallback for subtitle-heavy/simple presets |
| Remotion React components | Shared preview/export components, layered motion, bubble shapes, callouts, gradients, kinetic type | Heavier render/memory, licence must be rechecked at company scale, needs worker/queue for SaaS | Primary next-version typography renderer |
| Hybrid Remotion + FFmpeg | Visual parity plus proven media/audio/final encode/ffprobe | More moving parts; must define intermediate format and cache | Recommended |

Recommended architecture: canonical `TypographyDocument` JSON -> Remotion Player preview ->
Remotion typography render -> FFmpeg media/audio/final encode -> ffprobe + frame QA.
ASS/drawtext remains a declared fallback for simple effects or renderer failure.

## 3. Module design

### Typography preset registry
Versioned definitions for Dynamic Affiliate, Premium Luxury, Cinematic, Tech Commercial,
Lifestyle, Sport & Fashion, and Bubble & Pop. Each preset defines fonts, palette, element styles,
animation defaults, safe-zone behaviour, and supported controls. Bubble & Pop includes editable
bubble shape, fill, border, tail/speech shape where feasible, layered shadow, sticker outline,
pop/bounce/scale/wobble animation, and colour combinations.

### Motion components
Reusable components: HookHeadline, DynamicSubtitle, FeatureCallout, CTAEndCard, BubbleText,
HighlightWord, PointerLine, SafeZoneGuide. Components consume normalized coordinates, timing in
milliseconds/frames, animation curves, and renderer capability flags.

### Controls
Font family/weight/size, colour, outline, shadow, gradient, bubble shape/colour, position,
animation type/speed, entrance/exit duration, timing, visibility, layer order. Preview updates in
real time where feasible; export uses the same document snapshot.

### MY STYLES
Private user/org styles with save, name, organize, duplicate, edit, delete, default, and version
pinning. Multi-user release requires authentication, tenant isolation, private storage, quotas,
and audit before public SaaS exposure.

### AI Auto Content Engine
Structured output schema for three hooks, script, subtitles, benefit highlights, CTA suggestions,
scene text and timing. Each factual claim links to provenance: verified product field, user input,
or marked assumption. No invented specifications, prices/discounts, sales, ratings/reviews,
testimonials, or unsupported claims.

Modes are per element: AUTO, CUSTOM, HYBRID combinations. Custom text is locked from silent AI
replacement. Regenerate one element only, preserving other elements and previous versions.
Provider adapters are disabled by default; manual/template fallback must work without paid APIs.

## 4. Dependencies to evaluate after approval

- Existing: Next.js, React, Remotion, FFmpeg/ffprobe.
- Likely additions: Remotion Player/renderer packages matching installed Remotion version,
  schema validation library, self-hosted OFL font files and licence manifest.
- Later SaaS: database, private object storage, auth/tenant layer, durable render queue/workers,
  usage/cost ledger.
- No dependency should be installed during proposal phase.

## 5. Cost implications

- Development/proof phase: no paid API required. Use synthetic media, local/Codespaces free quota,
  self-hosted OFL fonts, manual/template content fallback.
- Remotion: recheck licence before commercial scale. Research on 2026-12-09 found Free License for
  individuals and companies up to three people, including commercial use; larger organizations may
  need Company License, with automator pricing per render and monthly minimum. This proposal does
  not activate any licence or billing.
- FFmpeg/libass: no licence fee for use as external tools, but exact binary/build licence and codec
  obligations must be audited before redistribution or commercial SaaS packaging.
- Fonts: prefer SIL Open Font License families; keep licence files with bundled fonts.
- AI content: optional BYOK/provider cost only after owner approval, estimate, cap, and usage log.
- Infrastructure: rendering compute, storage, bandwidth, queue/workers, backups, monitoring.

## 6. Implementation phases

### Phase 0 — Proof spike
TypographyDocument schema, font manifest, Dynamic Affiliate + Bubble & Pop sample MP4 proofs,
ASS fallback comparison, preview/export frame comparison, render time/memory measurement.
Gate: owner reviews proofs before full build.

### Phase 1 — Preset engine
All seven presets, hook/subtitles/callouts/CTA, safe zones, custom controls, 9:16 export.
Gate: seven sample MP4 proofs pass ffprobe, visual QA, BM/Unicode, Android playback.

### Phase 2 — MY STYLES and persistence
Private styles, default style, version pinning, project document persistence.
Gate: tenant isolation tests before multi-user exposure.

### Phase 3 — AI Auto Content
AUTO/CUSTOM/HYBRID, structured generation, provenance/assumption review, per-element regeneration,
provider adapters disabled by default.
Gate: claim-safety tests with missing/ambiguous product data.

### Phase 4 — Hardening
Render queue/workers, caching, performance/memory limits, failure fallback, licence audit,
1:1 and 16:9 profiles if approved.
Gate: load/failure tests and final proof pack.

## 7. Acceptance criteria

- Frozen MVP remains unchanged until owner approves a separate next-version branch/release.
- Each of seven presets has a rendered MP4 proof.
- Preview and exported MP4 visually match at sampled frames.
- Bahasa Malaysia and Unicode render correctly; text readable on small Android screens.
- Safe zones prevent platform UI overlap for selected profile.
- Bubble & Pop is editable, animated, and not a static text box.
- AUTO/CUSTOM/HYBRID respect user-locked text and per-element regeneration.
- No invented product claims; assumptions are visible for review.
- No paid API/service activated without explicit owner approval.

## 8. Owner decisions needed before implementation

1. Approve hybrid Remotion + FFmpeg route, or choose ASS-first lower-cost route.
2. Approve Phase 0 proof spike scope.
3. Confirm first font shortlist after licence/coverage audit.
4. Confirm whether MY STYLES starts local/single-user or waits for auth/database.
5. Confirm AI provider policy: manual/template only first, BYOK later, or approved provider later.
