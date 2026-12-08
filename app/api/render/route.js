import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { NextResponse } from 'next/server';
import { UPLOADS, OUTPUTS, ensureDirs, isSafeId } from '../../../lib/store';
import { TEMPLATES, MAX_CLIPS } from '../../../lib/templates';
export const runtime = 'nodejs';
const run = promisify(execFile);
const FONT = process.env.FONT_FILE || '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';
function wrap(text, n = 24) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean); const lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > n && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) lines.push(cur); return lines.slice(0, 4).join('\n');
}
async function probe(file) {
  const { stdout } = await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-show_entries', 'stream=codec_type', '-of', 'json', file]);
  const d = JSON.parse(stdout);
  return { duration: parseFloat(d.format?.duration || 0), hasAudio: (d.streams || []).some(s => s.codec_type === 'audio') };
}
export async function POST(req) {
  await ensureDirs();
  const body = await req.json().catch(() => ({}));
  const clips = (body.clips || []).filter(isSafeId).slice(0, MAX_CLIPS);
  if (!clips.length) return NextResponse.json({ error: 'Upload sekurang-kurangnya 1 klip video' }, { status: 400 });
  const tpl = TEMPLATES[body.template] || TEMPLATES.hook;
  const music = body.music && isSafeId(body.music) ? body.music : null;
  const id = crypto.randomUUID();
  const outName = `affiliate-${id}.mp4`;
  const out = path.join(OUTPUTS, outName);
  const args = ['-y']; const filters = []; let total = 0; const infos = [];
  for (const c of clips) { const f = path.join(UPLOADS, c); const info = await probe(f).catch(() => null); if (!info || !info.duration) return NextResponse.json({ error: `Klip tidak sah: ${c}` }, { status: 400 }); infos.push(info); total += info.duration; }
  clips.forEach((c, i) => { args.push('-i', path.join(UPLOADS, c)); });
  let nextInput = clips.length;
  const silentIdx = [];
  infos.forEach((info, i) => { if (!info.hasAudio) { args.push('-f', 'lavfi', '-t', String(info.duration), '-i', 'anullsrc=r=44100:cl=stereo'); silentIdx[i] = nextInput++; } });
  let musicIdx = null;
  if (music) { args.push('-stream_loop', '-1', '-i', path.join(UPLOADS, music)); musicIdx = nextInput++; }
  clips.forEach((c, i) => {
    filters.push(`[${i}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1[v${i}]`);
    const aIdx = infos[i].hasAudio ? i : silentIdx[i];
    filters.push(`[${aIdx}:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo[a${i}]`);
  });
  filters.push(`${clips.map((_, i) => `[v${i}][a${i}]`).join('')}concat=n=${clips.length}:v=1:a=1[vcat][acat]`);
  let vlabel = 'vcat';
  const hook = wrap(body.hook, 22);
  if (hook) {
    const hf = path.join(OUTPUTS, `${id}-hook.txt`); await fs.writeFile(hf, hook);
    filters.push(`[${vlabel}]drawtext=fontfile=${FONT}:textfile=${hf}:fontsize=64:fontcolor=${tpl.hookColor}:borderw=3:bordercolor=black:box=1:boxcolor=${tpl.box}:boxborderw=18:x=(w-text_w)/2:y=h*${tpl.hookY}[vhook]`);
    vlabel = 'vhook';
  }
  const subs = String(body.subtitles || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 12);
  for (let i = 0; i < subs.length; i++) {
    const sf = path.join(OUTPUTS, `${id}-sub${i}.txt`); await fs.writeFile(sf, wrap(subs[i], 30));
    const start = (total * i / subs.length).toFixed(2), end = (total * (i + 1) / subs.length).toFixed(2);
    filters.push(`[${vlabel}]drawtext=fontfile=${FONT}:textfile=${sf}:fontsize=48:fontcolor=${tpl.subColor}:borderw=3:bordercolor=black:box=1:boxcolor=black@0.55:boxborderw=14:x=(w-text_w)/2:y=h*0.78:enable='between(t,${start},${end})'[vsub${i}]`);
    vlabel = `vsub${i}`;
  }
  if (body.cta) {
    const cf = path.join(OUTPUTS, `${id}-cta.txt`); await fs.writeFile(cf, wrap(body.cta, 26));
    filters.push(`[${vlabel}]drawtext=fontfile=${FONT}:textfile=${cf}:fontsize=52:fontcolor=white:borderw=3:bordercolor=black:box=1:boxcolor=red@0.85:boxborderw=16:x=(w-text_w)/2:y=h*0.90[vcta]`);
    vlabel = 'vcta';
  }
  let alabel = 'acat';
  if (musicIdx !== null) {
    const vol = Math.min(1, Math.max(0, Number(body.musicVolume ?? 0.25)));
    filters.push(`[${musicIdx}:a]aresample=44100,volume=${vol}[mus]`);
    filters.push(`[acat][mus]amix=inputs=2:duration=first:dropout_transition=0[aout]`);
    alabel = 'aout';
  }
  args.push('-filter_complex', filters.join(';'), '-map', `[${vlabel}]`, '-map', `[${alabel}]`,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-t', String(total), out);
  try { await run('ffmpeg', args, { maxBuffer: 10 * 1024 * 1024 }); }
  catch (e) { return NextResponse.json({ error: 'Render gagal. Semak format klip/muzik.', detail: String(e.stderr || e.message).slice(-800) }, { status: 500 }); }
  return NextResponse.json({ file: outName, url: `/api/files/outputs/${outName}`, duration: total, width: 1080, height: 1920 });
}
