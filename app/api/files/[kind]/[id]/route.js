import fs from 'node:fs/promises';
import path from 'node:path';
import { UPLOADS, OUTPUTS, isSafeId } from '../../../../../lib/store';
export const runtime = 'nodejs';
export async function GET(req, { params }) {
  const { kind, id } = await params;
  if (!isSafeId(id) || !['uploads', 'outputs'].includes(kind)) return new Response('Not found', { status: 404 });
  const file = path.join(kind === 'uploads' ? UPLOADS : OUTPUTS, id);
  try {
    const data = await fs.readFile(file);
    const ext = path.extname(id).toLowerCase();
    const type = ext === '.mp4' ? 'video/mp4' : ext === '.mp3' ? 'audio/mpeg' : 'application/octet-stream';
    return new Response(data, { headers: { 'Content-Type': type, 'Content-Disposition': kind === 'outputs' ? `attachment; filename="${id}"` : 'inline' } });
  } catch { return new Response('Not found', { status: 404 }); }
}
