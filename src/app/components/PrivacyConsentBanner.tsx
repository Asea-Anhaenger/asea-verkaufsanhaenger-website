import { useState } from 'react';
import { Button } from './ui/button';
import { hasGoogleServicesConsent, saveGoogleServicesConsent } from '../lib/privacyConsent';
import { useLanguage } from '../context/LanguageContext';

interface PrivacyConsentBannerProps {
  forceOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export function PrivacyConsentBanner({ forceOpen, onClose, onNavigate }: PrivacyConsentBannerProps) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  if (!forceOpen) return null;

  const choose = (enabled: boolean) => {
    const saved = saveGoogleServicesConsent(enabled);
    setFailed(!saved);
    if (saved) onClose();
  };

  return (
    <section aria-label={t('footer_privacy_settings')} className="fixed bottom-4 left-4 right-4 z-[80] mx-auto max-h-[85dvh] max-w-xl overflow-auto rounded-lg border border-[#dfd9cf] bg-white p-5 shadow-2xl">
      <h2 className="font-semibold">{t('footer_privacy_settings')}</h2>
      <p className="my-2 text-sm text-[#55524c]">{t('maps_notice')}</p>
      <button type="button" className="text-sm underline" onClick={() => { onClose(); onNavigate('privacy'); }}>
        {t('footer_privacy')}
      </button>
      {failed && <p role="alert">{t('maps_failed')}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {[false, true].map(enabled => (
          <Button key={String(enabled)} type="button" variant="outline" aria-pressed={hasGoogleServicesConsent() === enabled}
            className="aria-pressed:border-black" onClick={() => choose(enabled)}>
            {enabled ? t('maps_enable') : t('maps_disable')}
          </Button>
        ))}
        <Button type="button" variant="ghost" onClick={onClose}>{t('maps_close')}</Button>
      </div>
    </section>
  );
}
