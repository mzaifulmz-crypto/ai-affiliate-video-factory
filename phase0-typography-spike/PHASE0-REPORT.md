# Phase 0 Typography & Motion Proof Spike Report

Date: 2026-12-09
Status: complete, stopped for owner review. Phase 1 not started.
Frozen MVP: unchanged, main commit 3c4a560b8ecf6e4b71b9d79e070a846508b1ea8f.
Development branch: phase0-typography-motion-proof (not merged into main).

## Deliverables

1. Working Remotion proof: Dynamic Affiliate and Bubble & Pop compositions in `src/index.jsx`.
2. FFmpeg integration proof: Remotion MP4 -> FFmpeg synthetic audio mix -> H.264/AAC final MP4.
3. Preview vs exported MP4 comparison: Remotion still frame 90 vs exported frame at 3.0s.
   - Dynamic Affiliate SSIM All: 0.984122
   - Bubble & Pop SSIM All: 0.984336
   Difference is mainly H.264 compression; layout/text/position match.
4. Font self-hosting/licensing: Noto Sans Bold/Black copied to `public/fonts/`, loaded via
   `@font-face` + Remotion `staticFile`, with `NOTO-COPYRIGHT.txt` showing SIL OFL 1.1.
   SHA256:
   - NotoSans-Black.ttf 1d26f3b7cd1028d6f8db489d6a049ba49da9d37deb41794ef89301fd9ce3f054
   - NotoSans-Bold.ttf e83493c945848ecd4a9ad0f6d19164541a0d3e23a9c952304a00a46e00272ac5
5. Sample MP4s:
   - `proofs/dynamic-affiliate-proof-final.mp4`: 1080x1920, 30fps, 5.0s, audio, 371,768 bytes.
   - `proofs/bubble-pop-proof-final.mp4`: 1080x1920, 30fps, 5.0s, audio, about 543 KB.
6. TypographyDocument JSON schema: `src/typography-document.schema.json`.

## Performance

Measured on this VM, 150 frames, 1080x1920, concurrency 2x:
- First Dynamic render including Chromium download/bundle: 74s.
- Warm Dynamic render: 28-32s.
- Warm Bubble & Pop render: 32-35s.
Approximately 5.6-7x realtime for a 5s synthetic composition. Real product footage, more layers,
longer duration, and weaker Codespaces CPU will be slower. Production needs render queue/workers,
caching, concurrency limits, timeout/retry, and memory monitoring.

## Technical limitations

- Proof uses synthetic background/product placeholder, not real product footage.
- No dashboard controls, MY STYLES persistence, auth, tenant isolation, or AI content generation.
- Preview proof is Remotion still frame, not yet embedded Remotion Player in dashboard.
- Font loading works, but production must pin exact font files/licences and test BM/Unicode glyphs.
- Bubble shapes are CSS rounded containers; advanced speech tails/sticker die-cut shapes need SVG
  components in Phase 1.
- Safe-zone guide is a generic inset, not platform-specific TikTok/Reels/Shorts profiles yet.
- Remotion licence must be rechecked before company/SaaS scale.

## Cost estimate for subsequent phases

- Phase 1 preset engine: RM0 paid services if local/Codespaces free quota, OFL fonts, existing
  Remotion/FFmpeg. Main cost is development time and render compute/quota.
- Phase 2 MY STYLES/persistence: RM0 possible for local/single-user; multi-user SaaS needs auth,
  database, private storage, backups, monitoring, possibly paid hosting after owner approval.
- Phase 3 AI Auto Content: RM0 with manual/template fallback; optional BYOK/provider usage only
  after owner approval, estimate, cap, and usage logging.
- Phase 4 hardening: worker/queue/storage/bandwidth costs depend on render volume. Remotion
  Company License may apply if organization exceeds Free License eligibility; no licence activated.
