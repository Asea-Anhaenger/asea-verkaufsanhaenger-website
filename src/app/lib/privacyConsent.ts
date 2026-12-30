const STORAGE_KEY = 'asea-privacy-consent';
const CHANGE_EVENT = 'asea-privacy-consent-change';

// A new decision is required after replacing the former combined analytics/maps prompt.
export function hasGoogleServicesConsent() {
  try {
    const choice = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
    return choice?.version === 2 && choice.googleServices === true;
  } catch {
    return false;
  }
}

export function saveGoogleServicesConsent(enabled: boolean) {
  try {
    if (enabled) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 2, googleServices: true, updatedAt: new Date().toISOString(),
      }));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // When storage is unavailable, still unload any active map on withdrawal.
    if (enabled) return false;
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: enabled }));
  return true;
}
