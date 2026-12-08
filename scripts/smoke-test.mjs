// Smoke test: generate synthetic clips, upload + render via API, verify MP4.
// Usage: npm run build && npm start (in another terminal), then npm test
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const base = process.env.BASE || 'http://localhost:3000';
fs.mkdirSync('/tmp/avf-test', { recursive: true });
for (const [name, color] of [['a.mp4', 'red'], ['b.mp4', 'blue']]) {
  execFileSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', `color=c=${color}:s=720x1280:r=30:d=2`, '-f', 'lavfi', '-i', 'sine=frequency=440:d=2', '-shortest', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', `/tmp/avf-test/${name}`], { stdio: 'ignore' });
}
execFileSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', 'sine=frequency=220:d=4', '-c:a', 'libmp3lame', '/tmp/avf-test/music.mp3'], { stdio: 'ignore' });
const fd = new FormData();
for (const n of ['a.mp4', 'b.mp4', 'music.mp3']) fd.append('files', new Blob([fs.readFileSync(`/tmp/avf-test/${n}`)]), n);
const up = await (await fetch(`${base}/api/upload`, { method: 'POST', body: fd })).json();
console.log('uploaded', up.files.map(f => f.name));
const r = await fetch(`${base}/api/render`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clips: [up.files[0].id, up.files[1].id], music: up.files[2].id, template: 'hook', hook: 'Test hook Malaysia!', subtitles: 'Baris satu\nBaris dua', cta: 'Klik beg kuning' }) });
const d = await r.json(); console.log('render', r.status, d);
if (!r.ok) process.exit(1);
const buf = Buffer.from(await (await fetch(base + d.url)).arrayBuffer());
fs.writeFileSync('/tmp/avf-test/out.mp4', buf);
const probe = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height', '-show_entries', 'format=duration', '-of', 'json', '/tmp/avf-test/out.mp4']).toString();
console.log(probe);
const p = JSON.parse(probe); const v = p.streams.find(s => s.codec_type === 'video');
if (v.width !== 1080 || v.height !== 1920) { console.error('FAIL size'); process.exit(1); }
console.log('SMOKE TEST PASS', buf.length, 'bytes');
