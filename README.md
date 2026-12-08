# AI Affiliate Video Factory (MVP)

Dashboard mesra telefon untuk hasilkan video affiliate Malaysia format **9:16 (1080×1920) MP4**:
upload klip, susun urutan, pilih template, tambah hook/subtitle/CTA, muzik latar, preview, render & download.

**Prinsip produk:** produk asal tidak diubah oleh AI. Hanya crop/scale ke 9:16 dan overlay teks.
Logo, label, warna dan bentuk produk kekal seperti klip asal.

**Kos:** percuma sahaja — Next.js + FFmpeg (open source). Tiada API berbayar, tiada billing, tiada API key.

## Jalankan dalam GitHub Codespaces

1. Buka repository dalam Codespaces (`.devcontainer` akan pasang Node, FFmpeg dan `npm install` automatik).
2. Dalam terminal Codespaces:
   ```bash
   npm run dev
   ```
3. Codespaces akan forward **port 3000** — klik "Open in Browser" pada popup, atau tab **Ports** → port 3000 → Open in Browser.
   Dari Android Chrome, link forwarded port itu boleh dibuka terus.
4. Upload klip dari telefon, susun, isi teks, tekan **Render MP4 9:16**, kemudian **Download MP4**.

> Nota: fail upload/render disimpan dalam `.data/` (diabaikan oleh Git). Jangan commit video/gambar peribadi ke repository Public.

## Jalankan lokal

```bash
npm install        # perlu Node >= 18.18 dan ffmpeg dalam PATH
npm run dev        # http://localhost:3000
```

Production:
```bash
npm run build
npm start
```

## Uji (smoke test)

```bash
npm run build && npm start   # terminal 1
npm test                     # terminal 2 — jana klip sintetik, render, sahkan 1080x1920
```

## Struktur

- `app/page.jsx` — dashboard mobile (upload, susun klip, template, teks, preview 9:16)
- `app/api/upload/route.js` — upload klip/muzik ke `.data/uploads`
- `app/api/render/route.js` — render FFmpeg: concat klip, crop 1080×1920, drawtext hook/subtitle/CTA, mix muzik
- `app/api/files/[kind]/[id]/route.js` — serve preview & download MP4
- `lib/templates.js` — template teks (Hook Kuning, Bersih Putih, Jualan Merah)
- `remotion/AffiliateVideo.jsx` — komposisi Remotion 1080×1920 (untuk preview/varian masa depan; eksport MVP guna FFmpeg percuma)
- `.devcontainer/devcontainer.json` — setup Codespaces (Node 22 + FFmpeg + port 3000)

## Had MVP

- Maksimum 8 klip, 200MB setiap fail. Render serentak dalam request (video panjang ambil masa).
- Subtitle dibahagi sama rata ikut tempoh video (bukan auto-caption/speech-to-text lagi).
- Preview tunjuk klip pertama sahaja; hasil render gabung semua klip ikut urutan.
- Tiada login/pangkalan data — sesuai untuk kegunaan peribadi dalam Codespaces.

## Bukti ujian (8 Dis 2026, lokal)

- FFmpeg export: smoke test render 2 klip sintetik + muzik -> MP4 1080x1920, 4.0s, h264+aac, 107,561 bytes. PASS.
- Remotion: `npm run remotion:render-test` render komposisi AffiliateVideo (60 frame, scale 0.5) -> MP4 540x960, 2.0s, h264, 11,038 bytes. PASS.
  Nota: eksport dashboard guna FFmpeg; Remotion belum disambung sebagai laluan eksport utama.
