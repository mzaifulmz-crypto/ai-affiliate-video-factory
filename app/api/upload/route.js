import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { UPLOADS, ensureDirs, safeName } from '../../../lib/store';
export const runtime = 'nodejs';
export async function POST(req) {
  await ensureDirs();
  const form = await req.formData();
  const files = form.getAll('files').filter(f => typeof f !== 'string');
  if (!files.length) return NextResponse.json({ error: 'Tiada fail dipilih' }, { status: 400 });
  const saved = [];
  for (const f of files.slice(0, 9)) {
    if (f.size > 200 * 1024 * 1024) return NextResponse.json({ error: `Fail terlalu besar: ${f.name}` }, { status: 413 });
    const id = crypto.randomUUID() + '-' + safeName(f.name);
    await fs.writeFile(path.join(UPLOADS, id), Buffer.from(await f.arrayBuffer()));
    saved.push({ id, name: f.name, size: f.size, type: f.type });
  }
  return NextResponse.json({ files: saved });
}
