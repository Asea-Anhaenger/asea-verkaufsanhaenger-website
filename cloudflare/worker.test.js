import { expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import worker from './worker.js';
import { handleAsNodeRequest } from 'cloudflare:node';

vi.mock('./public-key.generated.json', () => ({default: {key: 'test'}}));
vi.mock('cloudflare:node', () => ({ handleAsNodeRequest: vi.fn() }));
vi.mock('node:http', () => ({ createServer: () => ({ listen() {} }) }));

function visit(path, host = 'asea-anhaenger.com') {
  return worker.fetch(new Request('https://' + host + path), {
    ASSETS: { fetch: async req => new Response(new URL(req.url).pathname) },
  });
}

it.each(['/.env', '/%2eenv.local', '/folder/.git/config', '/backup.sql', '/package.json', '/bundle.js.map'])('blocks %s before serving assets', async path => {
  expect((await visit(path)).status).toBe(404);
});

it.each(['/api/send-contact', '/api/send-configuration'])('checks origin, JSON and request limits for %s', async path => {
  const limit = vi.fn().mockResolvedValueOnce({success: true}).mockResolvedValueOnce({success: false});
  const origin = 'https://asea-anhaenger.com';
  const post = headers => worker.fetch(new Request(origin + path, {
    method: 'POST', headers: {origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.1', ...headers},
  }), {FORM_LIMIT: {limit}});
  handleAsNodeRequest.mockReset().mockResolvedValueOnce(new Response('ok'));
  expect((await post({origin: 'https://other.invalid'})).status).toBe(403);
  expect((await post({'Content-Type': 'text/plain'})).status).toBe(415);
  expect((await post({})).status).toBe(200);
  const blocked = await post({});
  expect(blocked.status).toBe(429);
  expect(blocked.headers.get('Retry-After')).toBe('60');
  expect(limit).toHaveBeenCalledWith({key: '192.0.2.1'});
  expect(handleAsNodeRequest).toHaveBeenCalledTimes(1);
});

it.each([['17 3 * * *', '/api/keep-supabase-awake'], ['31 4 * * *', '/api/customer-followups']])('isolates the scheduled job %s', async (cron, path) => {
  handleAsNodeRequest.mockReset().mockResolvedValueOnce(new Response('ok'));
  expect((await visit(path)).status).toBe(404);
  await worker.scheduled({cron}, {ENABLE_CRONS: 'false', CRON_SECRET: 'test'});
  await expect(worker.scheduled({cron}, {ENABLE_CRONS: 'true'})).rejects.toThrow('Missing CRON_SECRET');
  expect(handleAsNodeRequest).not.toHaveBeenCalled();
  await worker.scheduled({cron}, {ENABLE_CRONS: 'true', CRON_SECRET: 'test'});
  expect(handleAsNodeRequest).toHaveBeenCalledTimes(1);
  const request = handleAsNodeRequest.mock.calls[0][1];
  expect(request.url).toBe('https://internal' + path);
  expect(request.headers.get('authorization')).toBe('Bearer test');
});

it('routes the configured Cloudflare triggers to one daily read and one daily review run', async () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  expect(config.triggers.crons.slice().sort()).toEqual(['17 3 * * *', '31 4 * * *']);
  handleAsNodeRequest.mockReset().mockImplementation(async () => new Response('{}'));
  for (const cron of config.triggers.crons.slice().sort()) {
    await worker.scheduled({cron}, {...config.vars, CRON_SECRET: 'test'});
  }
  expect(handleAsNodeRequest.mock.calls.map(([, req]) => new URL(req.url).pathname)).toEqual([
    '/api/keep-supabase-awake',
    '/api/customer-followups',
  ]);
});

it('reports partial mail failures as a failed scheduled run', async () => {
  handleAsNodeRequest.mockReset().mockResolvedValueOnce(new Response('{}', {status: 207}));
  await expect(worker.scheduled({cron: '31 4 * * *'}, {
    ENABLE_CRONS: 'true', CRON_SECRET: 'test',
  })).rejects.toThrow('Scheduled job failed: 207');
});

it.each(['/', '/bewertungen', '/en/modelle', '/sk/kontakt'])('allows public indexing: %s', async path => {
  const res = await visit(path);
  expect(res.status).toBe(200);
  expect(res.headers.has('X-Robots-Tag')).toBe(false);
  expect(await res.text()).toMatch(/\.html$/);
});

it.each(['/admin', '/bewertung?token=test', '/review-unsubscribe', '/api/customer-followups'])('keeps %s private', async path => {
  const res = await visit(path);
  expect(res.headers.get('X-Robots-Tag')).toContain('noindex');
  expect(res.headers.get('Cache-Control')).toContain('no-store');
  if (path.startsWith('/api/')) expect(res.status).toBe(404);
});

it.each(['asea-preview.asea-verwaltung.workers.dev', 'asea-anhaenger.com.example.org'])('fails closed on %s', async host => {
  expect((await visit('/', host)).status).toBe(401);
});

it('preserves path and query on www redirect', async () => {
  const res = await visit('/kontakt?x=1', 'www.asea-anhaenger.com');
  expect(res.status).toBe(308);
  expect(res.headers.get('Location')).toBe('https://asea-anhaenger.com/kontakt?x=1');
});

it.each([['/sitemap.xml', 'application/xml'], ['/robots.txt', 'text/plain']])('serves %s directly', async (path, type) => {
  const res = await visit(path);
  expect(res.headers.get('Content-Type')).toContain(type);
  expect(await res.text()).toBe(path);
});
