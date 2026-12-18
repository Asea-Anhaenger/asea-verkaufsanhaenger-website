import { useLanguage } from '../context/LanguageContext';

const generatedImages = new Set([
  '/about-team-alfred-placeholder.png',
  '/about-team-lukas-placeholder.png',
  '/about-team-sarah-placeholder.png',
  '/about-team-group-placeholder.png',
  ...['open', 'front', 'side', 'interior', 'rear'].map(
    view => `/images/models/verkaufsanhaenger/standard-${view}.png`,
  ),
]);

export function ImageCredit({ src, below = false }: { src: string; below?: boolean }) {
  const { t } = useLanguage();
  if (!generatedImages.has(src)) return null;

  return (
    <span className={below
      ? 'mt-2 block text-[11px] leading-4 text-[#67645f]'
      : 'pointer-events-none absolute bottom-2 right-3 rounded-sm bg-white/90 px-1.5 py-0.5 text-[11px] leading-4 text-[#484641]'}>
      {t('image_ai_generated')}
    </span>
  );
}
