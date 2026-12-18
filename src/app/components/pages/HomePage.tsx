import { ArrowRight, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useAdminData } from '../../context/AdminDataContext';
import { useLanguage } from '../../context/LanguageContext';
import { getHomepagePreviewReferences, getLatestApprovedReferences } from '../../lib/referenceUtils';
import { ReviewCard } from '../reviews/ReviewCard';
import { MODEL_CATEGORIES, type ModelCategory } from '../../data/modelCatalog';
import './home.css';

interface HomePageProps {
  onNavigate: (page: string, data?: any) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { references } = useAdminData();
  const { lang, t } = useLanguage();
  const title = t('home_hero_title').split(' ');
  const split = lang === 'de' ? 1 : 2;
  const visibleRefs = getLatestApprovedReferences(references, 8);
  const mobilePreviewRefs = getHomepagePreviewReferences(references, 1);
  const tabletPreviewRefs = getHomepagePreviewReferences(references, 2);

  const features = [
    { titleKey: 'home_feature1_title' as const, descKey: 'home_feature1_desc' as const },
    { titleKey: 'home_feature2_title' as const, descKey: 'home_feature2_desc' as const },
    { titleKey: 'home_feature3_title' as const, descKey: 'home_feature3_desc' as const },
    { titleKey: 'home_feature4_title' as const, descKey: 'home_feature4_desc' as const },
    { titleKey: 'home_feature5_title' as const, descKey: 'home_feature5_desc' as const },
    { titleKey: 'home_feature6_title' as const, descKey: 'home_feature6_desc' as const },
    { titleKey: 'home_feature7_title' as const, descKey: 'home_feature7_desc' as const },
    { titleKey: 'home_feature8_title' as const, descKey: 'home_feature8_desc' as const },
  ];

  return (
    <div className="asea-home">
      <section className="home-cover">
        <ImageWithFallback
          src="/images/asea-startseite-verkaufsanhaenger.jpg"
          width={3361}
          height={1911}
          alt={t('home_hero_alt')}
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="home-wrap home-lead">
          <p className="home-origin">{t('home_badge')}</p>
          <h1>{title.slice(0, split).join(' ')} <em>{title.slice(split).join(' ')}</em></h1>
          <div className="home-actions">
            <button type="button" className="home-solid" onClick={() => onNavigate('contact')}>
              {t('home_cta_primary')} <ArrowRight size={18} />
            </button>
            <button type="button" className="home-link" onClick={() => onNavigate('models')}>
              {t('home_cta_secondary')} <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      <section className="home-wrap home-section home-catalog">
        <div className="home-heading">
          <h2>{t('home_models_title')}</h2>
          <button type="button" className="home-link" onClick={() => onNavigate('models')}>
            {t('home_models_view_all')} <ArrowRight size={17} />
          </button>
        </div>
        <div className="home-models">
          {(['sales', 'cooling', 'exhibition'] as ModelCategory[]).map((category) => {
            const entry = MODEL_CATEGORIES.find((item) => item.id === category)!;
            const src = category === 'sales' ? '/images/models/th-523t-01/homepage-preview.webp' : entry.image;
            const alt = category === 'sales' ? entry.translations[lang].name + ' TH 523T.01' : entry.imageAlt[lang];
            return (
              <article key={category}>
                <ImageWithFallback src={src} alt={alt} className="w-full aspect-[4/3] object-cover" />
                <h3>{entry.translations[lang].name}</h3>
                <p>{entry.translations[lang].description}</p>
                <button
                  type="button"
                  className="home-link"
                  aria-label={`${entry.translations[lang].name} ${t('home_model_learn_more')}`}
                  onClick={() => onNavigate('model-category', { category })}
                >
                  {t('home_model_learn_more')} <ArrowRight size={17} />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-reviews">
        <div className="home-wrap home-section">
          <div className="home-heading">
            <div>
              <h2>{t('home_refs_title')}</h2>
              <p>{t('home_refs_subtitle')}</p>
            </div>
            <button type="button" className="home-link" onClick={() => onNavigate('reviews')}>
              {t('reviews_all_button')} <ArrowRight size={17} />
            </button>
          </div>

          {mobilePreviewRefs.length > 0 && (
            <div className="grid justify-items-center md:hidden">
              {mobilePreviewRefs.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  variant="polaroid"
                  index={index}
                  truncateText
                  compact
                  className="w-full max-w-[230px]"
                />
              ))}
            </div>
          )}

          {tabletPreviewRefs.length > 0 && (
            <div
              className="hidden justify-center gap-6 md:grid lg:hidden grid-flow-col auto-cols-[230px]"
            >
              {tabletPreviewRefs.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  variant="polaroid"
                  index={index}
                  truncateText
                  compact
                  className="w-full max-w-[230px]"
                />
              ))}
            </div>
          )}

          {visibleRefs.length > 0 && (
            <div className="mx-auto hidden max-w-[992px] gap-6 lg:grid lg:grid-cols-4">
              {visibleRefs.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  variant="polaroid"
                  index={index}
                  truncateText
                  compact
                  className="w-full max-w-[230px]"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="home-wrap home-section home-craft">
        <div>
          <h2>{t('home_features_title')}</h2>
          {t('home_features_subtitle') && <p>{t('home_features_subtitle')}</p>}
          <p className="home-promises">
            {t('home_hero_claim1')}<br />
            {t('home_hero_claim2')}<br />
            {t('home_hero_claim3')}
          </p>
        </div>
        <div>
          {features.map((feature, index) => (
            <details className="home-feature" key={feature.titleKey} open={index === 0}>
              <summary>
                {t(feature.titleKey)}
                <Plus size={20} strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p>{t(feature.descKey)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="home-contact relative overflow-hidden bg-[#1c1c1a] py-16 text-white md:py-24">
        <div className="absolute inset-x-0 top-0 h-1 bg-[#b08a57]" />
        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-24">
          <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-[1fr_auto]">
            <div className="border-l-2 border-[#b08a57] pl-5 md:pl-7">
              <h2 className="mb-4 text-2xl font-bold md:mb-5 md:text-4xl lg:text-5xl">{t('home_cta_title')}</h2>
              <p className="max-w-3xl text-base leading-relaxed text-white/72 md:text-xl">{t('home_cta_desc')}</p>
            </div>
            <div className="flex flex-col items-center gap-2 justify-self-start lg:justify-self-end">
              <Button size="lg" onClick={() => onNavigate('contact')} className="bg-[#b08a57] text-white hover:bg-[#9a7445] hover:shadow-xl transition-all duration-300">
                {t('home_cta_form')} <ArrowRight className="ml-2" size={20} />
              </Button>
              <button type="button" className="min-h-11 cursor-pointer text-sm text-white/80 hover:text-white hover:underline" onClick={() => onNavigate('contact')}>
                +43 664 410 5 007
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
