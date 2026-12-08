# MVP Beta Freeze & Android Verification

Date: 2026-12-08
Repository: mzaifulmz-crypto/ai-affiliate-video-factory
Branch: main
Frozen MVP commit: 3c4a560b8ecf6e4b71b9d79e070a846508b1ea8f

## Freeze rule

The working MVP is frozen. No feature expansion, redesign, or unnecessary refactoring.
Only critical bug fixes that block upload, ordering, text editing, rendering, download, or
security may be made, and only after owner approval.

Verified browser workflow:
- File picker PASS
- Upload two video clips and music PASS
- Reorder clips in UI PASS
- Edit hook, subtitles and CTA PASS
- Preview playback PASS
- Dashboard MP4 rendering PASS
- Browser MP4 download PASS
- ffprobe verification PASS: 1080x1920, 4 seconds, audio present

Android compatibility was owner-reported as tested and passed on 2026-12-09. Device model,
Chrome version, file sizes, and render time were not recorded in this report.

## Current limitations

- Authentication: no production user authentication in the MVP.
- Project persistence: no durable project database; uploads/outputs are local `.data` files.
- Private multi-user storage: not implemented; do not expose as public SaaS.
- SaaS security: no tenant isolation, roles, quotas, audit log, signed asset URLs, or abuse controls.
- Rendering: synchronous FFmpeg render; no durable job queue, retry, pause/resume, or worker scaling.
- Preview: first clip preview only; manual subtitles are split evenly by duration.
- Remotion: composition proof only; dashboard export uses FFmpeg.
- Codespaces: free quota only. Do not enable billing, add payment method, or accept paid resources.

## Codespaces billing and stopping

Billing was not enabled during testing and no payment method was added. To avoid quota use,
stop the Codespace when idle: GitHub Codespaces page or VS Code Codespaces panel -> select the
Codespace -> Stop codespace. Stopping preserves files in the Codespace; deleting removes it.
Do not make forwarded port 3000 public for beta testing unless owner explicitly approves.

## Android Chrome test checklist for owner

Use a real Android phone and Chrome. Use synthetic or non-private test clips first.

1. Open GitHub in Android Chrome and sign in.
2. Open repository `mzaifulmz-crypto/ai-affiliate-video-factory`.
3. Open the existing Codespace or create one only if free quota is available. Stop if billing/payment is requested.
4. In terminal, run `git pull --ff-only origin main`.
5. Run `npm install`.
6. Run `npm run build`.
7. Run `npm start`.
8. Open forwarded port 3000 in Android Chrome.
9. Confirm dashboard loads and text is readable without horizontal scrolling.
10. Tap video upload and select two real test clips from Android file picker/gallery.
11. Confirm both clips appear in order and status shows upload ready.
12. Use up/down controls to reorder clips, then restore desired order.
13. Upload one music file and confirm it appears.
14. Edit hook, subtitle lines, and CTA; confirm 9:16 preview updates.
15. Play preview; confirm video plays and controls respond.
16. Tap Render MP4 9:16; wait for success message.
17. Tap Download MP4; confirm Android downloads the file.
18. Open downloaded MP4 from Downloads/Gallery; confirm it plays with audio, correct order, text, and 9:16 format.
19. Record PASS/FAIL for each step, Android model, Chrome version, file sizes, render time, and screenshots/screen recording if possible.
20. Stop the Codespace when finished.

Android result: owner reported "tested passed" on 2026-12-09.
