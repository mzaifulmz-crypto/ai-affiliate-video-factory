import fs from 'node:fs/promises';
import path from 'node:path';
export const DATA = path.join(process.cwd(), '.data');
export const UPLOADS = path.join(DATA, 'uploads');
export const OUTPUTS = path.join(DATA, 'outputs');
export async function ensureDirs() { await fs.mkdir(UPLOADS, { recursive: true }); await fs.mkdir(OUTPUTS, { recursive: true }); }
export function safeName(name) { return path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80) || 'file'; }
export function isSafeId(id) { return /^[a-zA-Z0-9._-]+$/.test(id) && !id.includes('..'); }
