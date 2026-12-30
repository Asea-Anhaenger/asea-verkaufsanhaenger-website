import type { ReactNode } from 'react';
import { useLanguage, type Lang } from '../../context/LanguageContext';

type ImprintCopy = {
  title: string;
  subtitle: string;
  serviceProviderTitle: string;
  contactTitle: string;
  businessTitle: string;
  disclosureTitle: string;
  copyrightTitle: string;
  liabilityTitle: string;
  date: string;
  owner: string;
  country: string;
  phoneLabel: string;
  emailLabel: string;
  websiteLabel: string;
  glnLabel: string;
  chamberLabel: string;
  authorityLabel: string;
  activityLabel: string;
  tradeLawLabel: string;
  tradeLaw: string;
  activity: string;
  direction: string;
  copyright: string;
  images: string;
  liability: string;
  externalLinks: string;
};

const COPY: Record<Lang, ImprintCopy> = {
  de: {
    title: 'Impressum',
    subtitle: 'Angaben gemäß § 5 ECG, § 63 GewO 1994 und § 25 MedienG',
    serviceProviderTitle: 'Medieninhaber und Diensteanbieter',
    contactTitle: 'Kontakt',
    businessTitle: 'Unternehmensinformationen',
    disclosureTitle: 'Offenlegung nach Mediengesetz',
    copyrightTitle: 'Urheberrecht und Bildnachweise',
    liabilityTitle: 'Anfragen und externe Links',
    date: 'Stand: 30. Dezember 2026',
    owner: 'Inhaber: Alfred Erwin Gaffal',
    country: 'Österreich',
    phoneLabel: 'Telefon:',
    emailLabel: 'E-Mail:',
    websiteLabel: 'Website:',
    glnLabel: 'GLN der öffentlichen Verwaltung:',
    chamberLabel: 'Mitgliedschaft:',
    authorityLabel: 'Zuständige Behörde:',
    activityLabel: 'Tätigkeitsbeschreibung:',
    tradeLawLabel: 'Berufsrechtliche Vorschriften:',
    tradeLaw: 'Gewerbeordnung 1994',
    activity: 'Handel mit Automobilen, Motorrädern inkl. Bereifung, Zubehör',
    direction:
      'Grundlegende Richtung der Website: Information über das Unternehmen Verkaufsanhänger ASEA sowie dessen Produkte, Leistungen und Kontaktmöglichkeiten.',
    copyright:
      'Die auf dieser Website erstellten Inhalte und Werke unterliegen dem österreichischen Urheberrecht. Eine Nutzung außerhalb der gesetzlichen Grenzen bedarf der vorherigen Zustimmung des jeweiligen Rechteinhabers.',
    images: 'Die Rechte an Produktfotos, Grafiken und Kundenbildern liegen bei den jeweiligen Rechteinhabern. Bitte wenden Sie sich bei Fragen zur Bildnutzung an uns.',
    liability: 'Das Absenden einer Anfrage oder einer 3D-Konfiguration ist keine Bestellung. Die Darstellung dient der Planung. Ausstattung, technische Machbarkeit und Preis klären wir mit Ihnen im Einzelfall.',
    externalLinks: 'Für Inhalte verlinkter Seiten sind die jeweiligen Anbieter verantwortlich. Bitte teilen Sie uns rechtswidrige Inhalte mit, damit wir den Link prüfen können. Gesetzliche Haftungspflichten bleiben unberührt.',
  },
  en: {
    title: 'Legal notice',
    subtitle: 'Information under Austrian law (§ 5 ECG, § 63 GewO 1994 and § 25 MedienG)',
    serviceProviderTitle: 'Media Owner and Service Provider',
    contactTitle: 'Contact',
    businessTitle: 'Business Information',
    disclosureTitle: 'Disclosure under Austrian Media Law',
    copyrightTitle: 'Copyright and Image Credits',
    liabilityTitle: 'Enquiries and external links',
    date: 'Last updated: 30 December 2026',
    owner: 'Owner: Alfred Erwin Gaffal',
    country: 'Austria',
    phoneLabel: 'Phone:',
    emailLabel: 'Email:',
    websiteLabel: 'Website:',
    glnLabel: 'Public administration GLN:',
    chamberLabel: 'Membership:',
    authorityLabel: 'Competent authority:',
    activityLabel: 'Business activity:',
    tradeLawLabel: 'Professional regulations:',
    tradeLaw: 'Austrian Trade Regulation Act 1994',
    activity: 'Trade in automobiles and motorcycles including tyres and accessories',
    direction:
      'General direction of the website: information about Verkaufsanhänger ASEA, its products, services and contact options.',
    copyright:
      'The content and works created for this website are subject to Austrian copyright law. Use beyond statutory limits requires prior consent from the respective rights holder.',
    images: 'Product photos, graphics and customer images belong to their respective rights holders. Contact us with any questions about their use.',
    liability: 'Submitting an enquiry or 3D configuration does not place an order. The design is for planning purposes. We discuss equipment, feasibility and pricing with you individually.',
    externalLinks: 'Linked sites are managed by their respective providers. Please report unlawful content so we can review the link. Statutory liability remains unaffected.',
  },
  sk: {
    title: 'Tiráž',
    subtitle: 'Údaje podľa rakúskych predpisov (§ 5 ECG, § 63 GewO 1994 a § 25 MedienG)',
    serviceProviderTitle: 'Vlastník média a poskytovateľ služby',
    contactTitle: 'Kontakt',
    businessTitle: 'Informácie o podnikaní',
    disclosureTitle: 'Zverejnenie podľa rakúskeho mediálneho zákona',
    copyrightTitle: 'Autorské právo a obrazové zdroje',
    liabilityTitle: 'Dopyty a externé odkazy',
    date: 'Stav: 30. decembra 2026',
    owner: 'Majiteľ: Alfred Erwin Gaffal',
    country: 'Rakúsko',
    phoneLabel: 'Telefón:',
    emailLabel: 'E-mail:',
    websiteLabel: 'Web:',
    glnLabel: 'GLN verejnej správy:',
    chamberLabel: 'Členstvo:',
    authorityLabel: 'Príslušný orgán:',
    activityLabel: 'Opis činnosti:',
    tradeLawLabel: 'Profesijné predpisy:',
    tradeLaw: 'Rakúsky živnostenský zákon 1994',
    activity: 'Obchod s automobilmi a motocyklami vrátane pneumatík a príslušenstva',
    direction:
      'Základné zameranie webovej stránky: informácie o spoločnosti Verkaufsanhänger ASEA, jej produktoch, službách a možnostiach kontaktu.',
    copyright:
      'Obsah a diela vytvorené pre túto webovú stránku podliehajú rakúskemu autorskému právu. Použitie nad rámec zákonných limitov vyžaduje predchádzajúci súhlas príslušného držiteľa práv.',
    images: 'Práva k fotografiám produktov, grafike a fotografiám zákazníkov patria príslušným držiteľom práv. V prípade otázok k ich použitiu nás kontaktujte.',
    liability: 'Odoslanie dopytu alebo 3D konfigurácie nie je objednávkou. Návrh slúži na plánovanie. Vybavenie, technickú realizovateľnosť a cenu s vami dohodneme individuálne.',
    externalLinks: 'Za obsah odkazovaných stránok zodpovedajú ich poskytovatelia. Ak zistíte nezákonný obsah, oznámte nám ho, aby sme odkaz preverili. Zákonná zodpovednosť zostáva zachovaná.',
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl md:text-2xl text-[#2f2f2d] mb-4 md:mb-6 pb-2 border-b border-[#dfd9cf]">{title}</h2>
      <div className="space-y-3 text-[#55524c] leading-relaxed">{children}</div>
    </section>
  );
}

export function ImprintPage() {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.de;

  return (
    <div>
      <section className="relative bg-[#f8f7f3] py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-24">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-6xl mb-4 md:mb-6 text-[#2f2f2d]">{copy.title}</h1>
            <p className="text-base md:text-xl text-[#55524c] leading-relaxed">{copy.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-24">
          <div className="max-w-3xl mx-auto space-y-10 md:space-y-12">
            <Section title={copy.serviceProviderTitle}>
              <div className="space-y-1.5">
                <p className="text-[#2f2f2d] font-medium">Verkaufsanhänger ASEA</p>
                <p>{copy.owner}</p>
                <p>Lahrndorf 34</p>
                <p>4240 Waldburg</p>
                <p>{copy.country}</p>
              </div>
            </Section>

            <Section title={copy.contactTitle}>
              <p>
                <strong className="text-[#2f2f2d]">{copy.phoneLabel}</strong>{' '}
                <a href="tel:+436644105007" className="text-[#79582e] underline">
                  +43 664 410 5 007
                </a>
              </p>
              <p>
                <strong className="text-[#2f2f2d]">{copy.emailLabel}</strong>{' '}
                <a href="mailto:asea.verwaltung@gmail.com" className="text-[#79582e] underline">
                  asea.verwaltung@gmail.com
                </a>
              </p>
              <p>
                <strong className="text-[#2f2f2d]">{copy.websiteLabel}</strong>{' '}
                <a
                  href="https://asea-anhaenger.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#79582e] underline"
                >
                  asea-anhaenger.com
                </a>
              </p>
            </Section>

            <Section title={copy.businessTitle}>
              <p>
                <strong className="text-[#2f2f2d]">{copy.glnLabel}</strong> 9110004831331
              </p>
              <p>
                <strong className="text-[#2f2f2d]">{copy.chamberLabel}</strong> Wirtschaftskammer Oberösterreich
              </p>
              <p>
                <strong className="text-[#2f2f2d]">{copy.authorityLabel}</strong> Bezirkshauptmannschaft Freistadt
              </p>
              <p>
                <strong className="text-[#2f2f2d]">{copy.activityLabel}</strong> {copy.activity}
              </p>
              <p>
                <strong className="text-[#2f2f2d]">{copy.tradeLawLabel}</strong>{' '}
                <a
                  href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#79582e] underline"
                >
                  {copy.tradeLaw}
                </a>
              </p>
            </Section>

            <Section title={copy.disclosureTitle}>
              <p>{copy.direction}</p>
            </Section>

            <Section title={copy.copyrightTitle}>
              <p>{copy.copyright}</p>
              <p>{copy.images}</p>
            </Section>

            <Section title={copy.liabilityTitle}>
              <p>{copy.liability}</p>
              <p>{copy.externalLinks}</p>
            </Section>

            <div className="pt-6 border-t border-[#dfd9cf]">
              <p className="text-sm text-[#625f59]">{copy.date}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
