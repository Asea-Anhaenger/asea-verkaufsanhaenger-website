import type { IncomingMessage, ServerResponse } from 'node:http';
import { afterEach, expect, it, vi } from 'vitest';
import handler from './customer-followups';

const rpc = vi.hoisted(() => vi.fn());
vi.mock('@supabase/supabase-js', () => ({createClient: () => ({rpc})}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it.each([true, false])('does not resend after acceptance when database recovery is %s', async recovers => {
  vi.stubEnv('SUPABASE_URL', 'https://test.invalid');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test');
  vi.stubEnv('SITE_URL', 'https://test.invalid');
  vi.stubEnv('CRON_SECRET', 'test');
  vi.stubEnv('RESEND_API_KEY', 'test');
  vi.stubEnv('FOLLOWUP_FROM_EMAIL', 'sender@example.org');
  const send = vi.fn().mockResolvedValue(new Response('{}'));
  vi.stubGlobal('fetch', send);
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const statuses: string[] = [];
  rpc.mockImplementation(async (name, args) => {
    if (name === 'claim_due_customer_reminders') return {data: [{
      customer_id: 17, customer_name: 'Test', customer_email: 'test@example.org',
      reminder_stage: 'two_month', preferred_language: 'de',
      purchased_item: 'Test', purchase_date: '2025-01-01',
    }]};
    if (name === 'record_customer_reminder_result') {
      statuses.push(args.p_status);
      if (!recovers || statuses.length === 1) return {error: {message: 'unavailable'}};
    }
    return {data: true};
  });
  const req = {method: 'GET', headers: {authorization: 'Bearer test'}} as IncomingMessage;
  const res = {setHeader: vi.fn(), end: vi.fn()} as unknown as ServerResponse;
  await handler(req, res);
  expect(send).toHaveBeenCalledTimes(1);
  expect(send.mock.calls[0][1].headers['Idempotency-Key']).toBe('review/17/2025-01-01/two_month');
  expect(statuses).toEqual(recovers ? ['sent', 'sent'] : ['sent', 'sent', 'sent']);
  expect(res.statusCode).toBe(recovers ? 200 : 207);
});
