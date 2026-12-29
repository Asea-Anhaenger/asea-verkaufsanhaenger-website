import { expect, it, vi } from 'vitest';
import worker from './worker.js';

vi.mock('cloudflare:node', () => ({ handleAsNodeRequest: vi.fn() }));
vi.mock('node:http', () => ({ createServer: () => ({ listen() {} }) }));

function visit(path, host = 'asea-anhaenger.com') {
  return worker.fetch(new Request('https://' + host + path), {
    ASSETS: { fetch: async req => new Response(new URL(req.url).pathname) },
  });
}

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
