import { createServer } from 'node:http';
import { handleAsNodeRequest } from 'cloudflare:node';
import contact from '../api/send-contact.ts';
import configuration from '../api/send-configuration.ts';
import followups from '../api/customer-followups.ts';
import keepAwake from '../api/keep-supabase-awake.ts';
import config from '../vercel.json';
import publicKey from './public-key.generated.json';

const forms = new Map([
  ['/api/send-contact', contact],
  ['/api/send-configuration', configuration],
]);
const jobs = new Map([
  ['/api/customer-followups', followups],
  ['/api/keep-supabase-awake', (req, res) => keepAwake(req, res, publicKey.key)],
]);

// Only scheduled events may reach the jobs, never a public HTTP request.
createServer(async (req, res) => {
  const handler = forms.get(req.url) ?? jobs.get(req.url);
  if (!handler) return res.writeHead(404).end();
  try {
    await handler(req, res);
  } catch {
    res.writeHead(500).end();
  }
}).listen(8080);

const routes = config.rewrites.filter(r => r.destination.startsWith('/seo/'))
  .map(r => ({ ...r, pattern: new RegExp('^' + r.source.replace(':slug', '([^/]+)') + '$') }));

async function serve(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  let decoded;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return new Response(null, {status: 400});
  }
  // Never send internal files or the SPA fallback for private paths.
  if (/(?:^|[\\/])\.(?!well-known(?:\/|$))|\.(?:map|pem|key|sql|bak)$/i.test(decoded) ||
      /^\/(?:wrangler\.jsonc|vercel\.json|package(?:-lock)?\.json)$/i.test(decoded)) {
    return new Response(null, {status: 404});
  }
  if (forms.has(path)) {
    if (request.method === 'POST') {
      const origin = request.headers.get('Origin');
      if (origin && origin !== url.origin) return new Response(null, {status: 403});
      if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '')) {
        return new Response(null, {status: 415});
      }
      const key = request.headers.get('CF-Connecting-IP') || 'unknown';
      if (!(await env.FORM_LIMIT.limit({key})).success) {
        return new Response(null, {status: 429, headers: {'Retry-After': '60'}});
      }
    }
    url.search = '';
    url.pathname = path;
    return handleAsNodeRequest(8080, new Request(url, request));
  }
  if (path.startsWith('/api/')) return new Response(null, {status: 404});
  const redirect = config.redirects.find(r => r.source === path);
  if (redirect) {
    url.pathname = redirect.destination;
    return Response.redirect(url, 308);
  }
  const route = routes.find(r => r.pattern.test(path));
  const asset = name => {
    url.pathname = name;
    return env.ASSETS.fetch(new Request(url, {method: request.method}));
  };
  const response = await asset(route ? path.replace(route.pattern, route.destination.replace(':slug', '$1')) : path === '/' ? '/index.html' : path);
  return response.status === 404 && !path.includes('.') ? asset('/index.html') : response;
}

function previewAuthorized(request, env) {
  const auth = request.headers.get('authorization') || '';
  const expected = env.PREVIEW_PASSWORD && 'Basic ' + btoa('asea:' + env.PREVIEW_PASSWORD);
  return expected && /^Basic [A-Za-z0-9+/]+=*$/.test(auth) && auth.length === expected.length &&
    crypto.subtle.timingSafeEqual(new TextEncoder().encode(auth), new TextEncoder().encode(expected));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const preview = url.hostname !== 'asea-anhaenger.com';
    if (url.hostname === 'www.asea-anhaenger.com' || (!preview && url.protocol !== 'https:')) {
      url.host = 'asea-anhaenger.com';
      url.protocol = 'https:';
      return Response.redirect(url, 308);
    }
    if (preview && !previewAuthorized(request, env)) {
      return new Response(null, {status: 401, headers: {'WWW-Authenticate': 'Basic realm="ASEA Preview"'}});
    }
    const result = await serve(request, env);
    const response = new Response(result.body, result);
    for (const rule of config.headers) {
      if (rule.source === '/(.*)' || rule.source === path) {
        for (const {key, value} of rule.headers) response.headers.set(key, value);
      }
    }
    if (preview || /^\/(?:api|admin|bewertung|bewertung-abmelden|review|review-unsubscribe|seo)(?:\/|$)/i.test(path)) {
      response.headers.set('Referrer-Policy', 'no-referrer');
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
      response.headers.set('Cache-Control', 'private, no-store');
    }
    return response;
  },
  async scheduled(event, env) {
    if (env.ENABLE_CRONS !== 'true') return;
    if (!env.CRON_SECRET) throw new Error('Missing CRON_SECRET');
    const job = config.crons.find(j => j.schedule === event.cron);
    if (!job || !jobs.has(job.path)) throw new Error('Unknown job');
    const result = await handleAsNodeRequest(8080, new Request('https://internal' + job.path, {
      headers: {authorization: 'Bearer ' + env.CRON_SECRET},
    }));
    if (result.status !== 200) throw new Error('Scheduled job failed: ' + result.status);
  },
};
