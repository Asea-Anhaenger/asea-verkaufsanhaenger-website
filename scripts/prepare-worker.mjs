import { writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';

// Workers Builds exposes Vite variables at build time, not to scheduled events.
const env = loadEnv('cloudflare', process.cwd(), 'VITE_SUPABASE_');
const key = env.VITE_SUPABASE_ANON_KEY?.trim() || '';
if (key && !key.startsWith('sb_publishable_')) {
  const payload = JSON.parse(Buffer.from(key.split('.')[1] || '', 'base64url').toString());
  if (payload.role !== 'anon') throw new Error('Expected the public Supabase anon key');
}
await writeFile(new URL('../cloudflare/public-key.generated.json', import.meta.url), JSON.stringify({ key }));
