'use client';
import { useState } from 'react';
import { TEMPLATES } from '../lib/templates';
export default function Page() {
  const [clips, setClips] = useState([]); const [music, setMusic] = useState(null);
  const [template, setTemplate] = useState('hook'); const [hook, setHook] = useState('Dapur kemas, semua tersusun!');
  const [subtitles, setSubtitles] = useState('Tengok hasil dia\nSenang guna setiap hari');
  const [cta, setCta] = useState('Klik beg kuning untuk order');
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(''); const [result, setResult] = useState(null);
  async function upload(fileList, isMusic) {
    const fd = new FormData(); [...fileList].forEach(f => fd.append('files', f));
    setBusy(true); setMsg('Upload...');
    const r = await fetch('/api/upload', { method: 'POST', body: fd }); const d = await r.json(); setBusy(false);
    if (!r.ok) return setMsg(d.error || 'Upload gagal');
    if (isMusic) setMusic(d.files[0]); else setClips(c => [...c, ...d.files].slice(0, 8));
    setMsg('Upload siap.');
  }
  function move(i, dir) { setClips(c => { const n = [...c]; const j = i + dir; if (j < 0 || j >= n.length) return c; [n[i], n[j]] = [n[j], n[i]]; return n; }); }
  async function render() {
    setBusy(true); setResult(null); setMsg('Render MP4 1080x1920...');
    const r = await fetch('/api/render', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clips: clips.map(c => c.id), music: music?.id, template, hook, subtitles, cta }) });
    const d = await r.json(); setBusy(false);
    if (!r.ok) return setMsg((d.error || 'Render gagal') + '\n' + (d.detail || ''));
    setResult(d); setMsg(`Siap! ${d.width}x${d.height}, ${d.duration.toFixed(1)} saat.`);
  }
  return <main>
    <h1>🎬 AI Affiliate Video Factory</h1>
    <p className="small">Video affiliate Malaysia 9:16. Produk asal tidak diubah — hanya crop/scale dan overlay teks. Tiada AI ubah logo, label, warna atau bentuk produk.</p>
    <section><h2>1. Upload klip video</h2>
      <input type="file" accept="video/*" multiple onChange={e => upload(e.target.files, false)} />
      {clips.map((c, i) => <div className="clip" key={c.id}><span>{i + 1}. {c.name}</span><span className="row">
        <button onClick={() => move(i, -1)}>↑</button><button onClick={() => move(i, 1)}>↓</button>
        <button onClick={() => setClips(clips.filter((_, j) => j !== i))}>✕</button></span></div>)}
      <label>Muzik latar (pilihan)</label>
      <input type="file" accept="audio/*" onChange={e => upload(e.target.files, true)} />
      {music && <p className="small">🎵 {music.name}</p>}
    </section>
    <section><h2>2. Template & teks</h2>
      <label>Template</label>
      <select value={template} onChange={e => setTemplate(e.target.value)}>{Object.entries(TEMPLATES).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}</select>
      <label>Hook (3 saat pertama)</label><input value={hook} onChange={e => setHook(e.target.value)} />
      <label>Subtitle (satu baris = satu paparan)</label><textarea rows="4" value={subtitles} onChange={e => setSubtitles(e.target.value)} />
      <label>CTA</label><input value={cta} onChange={e => setCta(e.target.value)} />
    </section>
    <section><h2>3. Preview 9:16</h2>
      <div className="preview">
        {clips[0] ? <video src={`/api/files/uploads/${clips[0].id}`} controls playsInline /> : <p style={{ padding: 20 }}>Upload klip untuk preview</p>}
        <div className="hook">{hook}</div><div className="sub">{subtitles.split('\n')[0]}</div><div className="cta">{cta}</div>
      </div>
    </section>
    <section><h2>4. Render & eksport</h2>
      <button disabled={busy || !clips.length} onClick={render}>{busy ? 'Tunggu...' : 'Render MP4 9:16'}</button>
      <p className="err">{msg}</p>
      {result && <a className="dl" href={result.url}>⬇ Download MP4</a>}
    </section>
  </main>;
}
