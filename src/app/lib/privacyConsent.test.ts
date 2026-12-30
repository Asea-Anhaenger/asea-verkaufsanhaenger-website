import { afterEach, expect, it, vi } from 'vitest';
import { hasGoogleServicesConsent, saveGoogleServicesConsent } from './privacyConsent';

afterEach(() => vi.unstubAllGlobals());

it('requires a current, affirmative decision and clears it on withdrawal', () => {
  let stored: string | null = null;
  const dispatchEvent = vi.fn();
  vi.stubGlobal('window', {
    dispatchEvent,
    localStorage: {
      getItem: () => stored,
      setItem: (_key: string, value: string) => { stored = value; },
      removeItem: () => { stored = null; },
    },
  });
  for (const value of [null, 'invalid', '{"version":1,"googleServices":true}', '{"version":2,"googleServices":"false"}']) {
    stored = value;
    expect(hasGoogleServicesConsent()).toBe(false);
  }
  expect(saveGoogleServicesConsent(true)).toBe(true);
  expect(hasGoogleServicesConsent()).toBe(true);
  expect(saveGoogleServicesConsent(false)).toBe(true);
  expect(hasGoogleServicesConsent()).toBe(false);
  expect(dispatchEvent.mock.calls.map(([event]) => event.detail)).toEqual([true, false]);
});

it('does not enable Maps if local storage is unavailable', () => {
  vi.stubGlobal('window', { localStorage: null });
  expect(saveGoogleServicesConsent(true)).toBe(false);
  expect(hasGoogleServicesConsent()).toBe(false);
});
