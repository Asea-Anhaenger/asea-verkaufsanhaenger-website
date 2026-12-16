import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useAdminData } from '../../context/AdminDataContext';
import { useLanguage } from '../../context/LanguageContext';
import { getHomepagePreviewReferences, getLatestApprovedReferences } from '../../lib/referenceUtils';
import { ReviewCard } from '../reviews/ReviewCard';
import { MODEL_CATEGORIES, type ModelCategory } from '../../data/modelCatalog';
import './home.css';

const photos = [
  '/images/asea-startseite-verkaufsanhaenger.jpg',
  '/images/models/th-523t-01/04-interior.webp',
  '/images/models/verkaufsanhaenger/20240717_120058.jpg',
];

interface HomePageProps {
  onNavigate: (page: string, data?: any) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { references } = useAdminData();
  const { lang, t } = useLanguage();
  const [photo, setPhoto] = useState(0);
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
          key={photo}
          src={photos[photo]}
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
        <div className="home-wrap home-caption">
          <p>
            <span>{t('home_hero_claim1')}</span>{' '}
            <span>{t('home_hero_claim2')}</span>{' '}
            <span>{t('home_hero_claim3')}</span>
          </p>
          <div className="home-controls">
            <span aria-live="polite">0{photo + 1} / 0{photos.length}</span>
            <button type="button" aria-label={t('review_image_previous')} onClick={() => setPhoto((photo + photos.length - 1) % photos.length)}>
              <ArrowLeft size={20} />
            </button>
            <button type="button" aria-label={t('review_image_next')} onClick={() => setPhoto((photo + 1) % photos.length)}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="home-wrap home-section">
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
            <div className="grid grid-cols-1 justify-items-center gap-y-9 px-4 py-3 md:hidden">
              {mobilePreviewRefs.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  variant="polaroid"
                  index={index}
                  truncateText
                  className="w-full max-w-[315px]"
                />
              ))}
            </div>
          )}

          {tabletPreviewRefs.length > 0 && (
            <div
              className={`hidden justify-items-center gap-x-6 gap-y-9 px-3 py-3 md:grid lg:hidden ${
                tabletPreviewRefs.length === 1 ? 'mx-auto max-w-[330px] grid-cols-1' : 'mx-auto max-w-[700px] grid-cols-2'
              }`}
            >
              {tabletPreviewRefs.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  variant="polaroid"
                  index={index}
                  truncateText
                  className="w-full max-w-[320px]"
                />
              ))}
            </div>
          )}

          {visibleRefs.length > 0 && (
            <div className="hidden gap-x-7 gap-y-11 px-3 py-3 lg:grid lg:grid-cols-4">
              {visibleRefs.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  variant="polaroid"
                  index={index}
                  truncateText
                  className="mx-auto w-full max-w-[320px]"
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
          <ImageWithFallback src="/images/models/verkaufsanhaenger/20240719_095754.jpg" alt={t('home_hero_alt')} />
        </div>
        <div>
          {features.map(feature => (
            <div className="home-feature" key={feature.titleKey}>
              <h3>{t(feature.titleKey)}</h3>
              <p>{t(feature.descKey)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-contact">
        <div className="home-wrap home-section">
          <h2>{t('home_cta_title')}</h2>
          <div>
            <p>{t('home_cta_desc')}</p>
            <div className="home-actions">
              <button type="button" className="home-solid" onClick={() => onNavigate('contact')}>
                {t('home_cta_form')} <ArrowRight size={18} />
              </button>
              <button type="button" className="home-link" onClick={() => onNavigate('contact')}>
                +43 664 410 5 007
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
