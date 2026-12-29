import { createServer } from 'node:http';
import { handleAsNodeRequest } from 'cloudflare:node';
import contact from '../api/send-contact.ts';
import configuration from '../api/send-configuration.ts';
import followups, {buildFollowupEmail, sendEmail} from '../api/customer-followups.ts';
import keepAwake from '../api/keep-supabase-awake.ts';
import config from '../vercel.json';

const forms = new Map([
  ['/api/send-contact', contact],
  ['/api/send-configuration', configuration],
]);
const jobs = new Map([
  ['/api/customer-followups', followups],
  ['/api/keep-supabase-awake', keepAwake],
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
  if (forms.has(path)) {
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

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    // Fail closed until the test password has been set in Cloudflare.
    const auth = request.headers.get('authorization') || '';
    const expected = env.PREVIEW_PASSWORD && 'Basic ' + btoa('asea:' + env.PREVIEW_PASSWORD);
    if (!expected || !/^Basic [A-Za-z0-9+/]+=*$/.test(auth) || auth.length !== expected.length ||
        !crypto.subtle.timingSafeEqual(new TextEncoder().encode(auth), new TextEncoder().encode(expected))) {
      return new Response(null, {status: 401, headers: {'WWW-Authenticate': 'Basic realm="ASEA Preview"'}});
    }
    const result = await serve(request, env);
    const response = new Response(result.body, result);
    for (const rule of config.headers) {
      if (rule.source === '/(.*)' || rule.source === path) {
        for (const {key, value} of rule.headers) response.headers.set(key, value);
      }
    }
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  },
  async scheduled(event, env) {
    if (event.cron === '* * * * *') {
      if (event.scheduledTime < Date.parse('2026-12-29T11:59Z') ||
          event.scheduledTime >= Date.parse('2026-12-29T12:20Z') ||
          !env.PREVIEW_PASSWORD || !env.CRON_SECRET || env.ENABLE_CRONS !== 'false') return;
      const to = 'asea.verwaltung@gmail.com';
      const email = buildFollowupEmail({
        customer_id: 0, customer_email: to, customer_name: 'ASEA Test',
        preferred_language: 'de', purchased_item: 'Testanhänger',
        purchase_date: '2026-10-29', reminder_stage: 'two_month'
      }, 'https://example.invalid', 'test', 'test');
      return sendEmail({...email, to, subject: '[Cloudflare-Test] ' + email.subject,
        testKey: 'asea-preview-review-20261229-01'});
    }
    if (env.ENABLE_CRONS !== 'true' || !env.CRON_SECRET) return;
    const job = config.crons.find(j => j.schedule === event.cron);
    if (!job || !jobs.has(job.path)) throw new Error('Unknown job');
    const result = await handleAsNodeRequest(8080, new Request('https://internal' + job.path, {
      headers: {authorization: 'Bearer ' + env.CRON_SECRET},
    }));
    if (!result.ok) throw new Error('Scheduled job failed: ' + result.status);
  },
};
