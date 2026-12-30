import type { ReactNode } from 'react';
import { useLanguage, type Lang } from '../../context/LanguageContext';

type PrivacySection = {
  title: string;
  paragraphs: string[];
};

type PrivacyCopy = {
  title: string;
  subtitle: string;
  controllerTitle: string;
  controllerIntro: string;
  phoneLabel: string;
  emailLabel: string;
  objection: string;
  rightsTitle: string;
  rightsIntro: string;
  rights: string[];
  authority: string;
  date: string;
  sections: PrivacySection[];
};

const COPY: Record<Lang, PrivacyCopy> = {
  de: {
    title: 'Datenschutzerklärung',
    subtitle: 'Konkrete Informationen zur Datenverarbeitung auf dieser ASEA-Website.',
    controllerTitle: 'Verantwortlicher',
    controllerIntro: 'Verantwortlich für die Datenverarbeitung auf dieser Website ist:',
    phoneLabel: 'Telefon:',
    emailLabel: 'E-Mail:',
    objection: 'Widerspruch und Widerruf: Schreiben Sie uns an die obige Adresse. Gegen Verarbeitungen nach Art. 6 Abs. 1 lit. f DSGVO können Sie aus Gründen Ihrer besonderen Situation Widerspruch einlegen, gegen Direktwerbung jederzeit ohne Begründung. Einwilligungen sind jederzeit widerrufbar. Die Verarbeitung bis dahin bleibt rechtmäßig.',
    rightsTitle: 'Ihre Rechte',
    rightsIntro: 'Sie haben nach Maßgabe der DSGVO insbesondere folgende Rechte:',
    rights: [
      'Auskunft über die verarbeiteten personenbezogenen Daten',
      'Berichtigung unrichtiger oder unvollständiger Daten',
      'Löschung, soweit keine gesetzlichen Aufbewahrungs- oder Nachweispflichten entgegenstehen',
      'Einschränkung der Verarbeitung',
      'Datenübertragbarkeit, soweit anwendbar',
      'Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen',
      'Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft',
    ],
    authority:
      'Sie können sich außerdem bei der Österreichischen Datenschutzbehörde, Barichgasse 40-42, 1030 Wien, dsb@dsb.gv.at, beschweren.',
    date: 'Stand: 30. Dezember 2026',
    sections: [
      {
        title: 'Website und Sicherheit',
        paragraphs: [
          "Cloudflare, Inc. liefert unsere Website aus und verarbeitet Formulare über Cloudflare Workers. Dazu gehören IP-Adresse, Zeitpunkt, aufgerufene URL samt Parametern, Browserdaten, Statuscode und bei Formularen der gesendete Inhalt. Zur Abwehr von Missbrauch begrenzen wir Formularaufrufe anhand der IP-Adresse.",
          "Bei Abrufen von Modellen, Bildern oder Bewertungen erhält auch Supabase (Supabase Pte. Ltd.) technische Verbindungsdaten. Supabase stellt Datenbank, Dateispeicher und die Anmeldung für den Verwaltungsbereich bereit. Wir verarbeiten Zugriffsdaten, Anmeldekennung und Sitzungsdaten zum sicheren Betrieb, zur Fehlerbehebung und zum Schutz vor unbefugtem Zugriff (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
      {
        title: 'Anfragen und 3D-Konfigurator',
        paragraphs: [
          "Wir verwenden die von Ihnen per Formular, Telefon oder E-Mail mitgeteilten Daten für Ihre Anfrage und Rückfragen. Für Angebote und die Erfüllung Ihres Vertrags gilt Art. 6 Abs. 1 lit. b DSGVO. In anderen Fällen ist unser berechtigtes Interesse, Anliegen zu beantworten und den geschäftlichen Austausch zu dokumentieren (Art. 6 Abs. 1 lit. f DSGVO).",
          "Das Kontaktformular speichert Name, E-Mail, Betreff, Nachricht und gegebenenfalls Telefonnummer in Supabase. Im Konfigurator senden Sie Vor- und Nachnamen, E-Mail, optionalen Text und die Planung als PDF mit Ansichten und Ausstattung an ASEA. Die Planung ist unverbindlich. Ohne die Pflichtangaben ist das Absenden nicht möglich. Sie können uns auch telefonisch erreichen.",
          "Resend (Plus Five Five, Inc.) versendet die interne Nachricht an unser Google-Postfach (Gmail) und die Bestätigung an Sie, bei Konfigurationen jeweils mit PDF. Resend verarbeitet dazu Adressen, Inhalte, Anhänge und Zustellinformationen. Für die E-Mail-Daten nennt Resend grundsätzlich 30 Tage. Das betrifft nicht die Kopien in den Postfächern.",
        ],
      },
      {
        title: 'Kauf und freiwillige Bewertungsanfragen',
        paragraphs: [
          "Nach dem Kauf können wir Name, E-Mail, Kaufdatum, Produkt, Sprache und Notizen aus dem Verkauf in Supabase für die Vertragsabwicklung speichern (Art. 6 Abs. 1 lit. b DSGVO). Eine Website-Anfrage allein löst keine Bewertungsserie aus.",
          "Nur mit dokumentierter Einwilligung senden wir über Resend bis zu drei Bewertungsanfragen, frühestens zwei, sechs und zwölf Monate nach dem Kauf (Art. 6 Abs. 1 lit. a DSGVO, § 174 TKG 2021). Sie können sich in jeder Nachricht abmelden oder uns schreiben. Ihre Entscheidung hat keinen Einfluss auf den Kauf.",
          "Wir speichern Einwilligungsnachweis, Versandstatus, Abmeldung und Prüfwerte persönlicher Links. Wir gleichen Bewertungen über den Link oder die E-Mail-Adresse mit Käufen ab, um weitere Anfragen nach einer Zuordnung zu stoppen und Missbrauch zu vermeiden (Art. 6 Abs. 1 lit. f DSGVO). Bitte geben Sie persönliche Links nicht weiter.",
        ],
      },
      {
        title: 'Bewertungen und Fotos',
        paragraphs: [
          "Wir prüfen freiwillige Rückmeldungen in Supabase und verwenden Ihre Kontaktdaten bei Rückfragen. Unser berechtigtes Interesse ist die Bearbeitung von Feedback und die Vermeidung von Missbrauch (Art. 6 Abs. 1 lit. f DSGVO). Ohne Pflichtangaben ist keine Einreichung möglich. Ihre Bewertung kann auch intern bleiben.",
          "Nur mit Zustimmung und nach Freigabe zeigen wir Name oder Firma, Ort, Modell, Jahr, Sterne, Text und gegebenenfalls Fotos öffentlich im Internet (Art. 6 Abs. 1 lit. a DSGVO). Bei persönlichen Links stammen Name und Kaufangaben aus dem Kundendatensatz. E-Mail und Telefon sind nicht Teil der öffentlichen Bewertung.",
          "Fotos werden mit gesonderter Zustimmung bereits bei der Dateiauswahl in den öffentlichen Supabase-Speicher übertragen. Wer die Datei-URL kennt, kann das Bild auch vor der Freigabe oder bei einem Abbruch abrufen. Verwenden Sie nur eigene Produktfotos ohne Personen, Kennzeichen oder Standortdaten. Für die Löschung bereits hochgeladener Bilder kontaktieren Sie uns bitte.",
        ],
      },
      {
        title: 'Speicher im Browser',
        paragraphs: [
          "Wir speichern Ihre Sprachwahl (asea-lang) und die Kartenfreigabe (asea-privacy-consent) lokal bis zur Änderung oder Löschung. Der persönliche Bewertungsschlüssel (asea-customer-review-token) bleibt im Sitzungsspeicher des Tabs. Für angemeldete Administratoren speichert Supabase die Sitzung lokal bis zur Abmeldung, Ungültigkeit oder Löschung.",
          "Diese Funktionen dienen der von Ihnen gewählten Darstellung, der Speicherung Ihrer Entscheidung und dem sicheren Zugriff (Art. 6 Abs. 1 lit. f DSGVO, § 165 Abs. 3 TKG 2021). Wenn Sie den Browserspeicher sperren, können Einstellungen und Anmeldungen verloren gehen.",
        ],
      },
      {
        title: 'Google Maps und WhatsApp',
        paragraphs: [
          "Die Standortkarte ist freiwillig. Erst nach Einwilligung erhält Google Ireland Limited Ihre IP-Adresse und Browserdaten und kann Cookies und andere Kennungen nutzen (Art. 6 Abs. 1 lit. a DSGVO, § 165 Abs. 3 TKG 2021). Unter „Datenschutzeinstellungen“ im Seitenfuß können Sie die Karte jederzeit deaktivieren. Bereits gesetzte Cookies können Sie im Browser löschen.",
          "WhatsApp ist ein externer Link. Erst beim Öffnen stellen Sie eine Verbindung zu WhatsApp Ireland Limited her. Dort können Verbindungs- und Nutzungsdaten verarbeitet werden. Wenn Sie uns schreiben, erhalten wir Ihre Nummer, Profilangaben und Nachricht zur Bearbeitung Ihrer Anfrage. Alternativ stehen Telefon und E-Mail zur Verfügung.",
        ],
      },
      {
        title: 'Empfänger und Übermittlungen außerhalb des EWR',
        paragraphs: [
          "Zugriff haben zuständige Mitarbeitende und die jeweils genannten Dienstleister sowie deren technische Unterauftragnehmer. Bei gesetzlichen Pflichten kommen Behörden und die Steuerberatung hinzu. Insbesondere bei Hosting, Support, E-Mail und Google-Diensten ist eine Verarbeitung außerhalb des EWR, etwa in den USA, möglich.",
          "Für solche Übermittlungen kommen je nach Empfänger Angemessenheitsbeschlüsse der EU-Kommission (Art. 45 DSGVO, für die USA nur bei erfassten zertifizierten Unternehmen) oder EU-Standardvertragsklauseln mit erforderlichen ergänzenden Maßnahmen (Art. 46 DSGVO) in Betracht. Informationen und Kopien der jeweils einschlägigen Garantien erhalten Sie über den oben genannten Kontakt.",
        ],
      },
      {
        title: 'Wie lange bleiben Daten gespeichert?',
        paragraphs: [
          "Für technische Daten ist die Dauer der Fehler- und Missbrauchsklärung maßgeblich. Bei Anfragen zählt der Abschluss der Bearbeitung einschließlich absehbarer Rückfragen, bei Verträgen die Abwicklung einschließlich Gewährleistung. Bei Bewertungen zählt der Prüfzweck bzw. die Dauer der gewünschten Veröffentlichung bis zum Widerruf. Bereits verbreitete Kopien im Internet können außerhalb unserer Kontrolle liegen.",
          "Erforderliche Nachweise bleiben für die Dauer einschlägiger Verjährungsfristen oder laufender Verfahren erhalten, Sperrvermerke solange nötig, um eine erneute Zusendung zu verhindern. Steuerlich relevante Unterlagen sind in der Regel sieben Jahre ab Ende des betreffenden Kalenderjahres aufzubewahren (§ 132 BAO, Art. 6 Abs. 1 lit. c DSGVO). Es gibt keine ausschließlich automatisierte Entscheidung mit rechtlicher oder ähnlich erheblicher Wirkung.",
        ],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    subtitle: 'Specific information on data processing on this ASEA website.',
    controllerTitle: 'Controller',
    controllerIntro: 'The controller responsible for data processing on this website is:',
    phoneLabel: 'Phone:',
    emailLabel: 'Email:',
    objection: 'Objection and withdrawal: Contact us at the address above. You can object to processing under Art. 6(1)(f) GDPR on grounds relating to your particular situation, and to direct marketing at any time without giving reasons. You may withdraw consent at any time without affecting the lawfulness of earlier processing.',
    rightsTitle: 'Your Rights',
    rightsIntro: 'Under the GDPR, you have in particular the following rights:',
    rights: [
      'Access to personal data processed about you',
      'Rectification of inaccurate or incomplete data',
      'Erasure, unless statutory retention or evidence obligations apply',
      'Restriction of processing',
      'Data portability, where applicable',
      'Objection to processing based on legitimate interests',
      'Withdrawal of consent with effect for the future',
    ],
    authority:
      'You may also lodge a complaint with the Austrian Data Protection Authority, Barichgasse 40-42, 1030 Vienna, dsb@dsb.gv.at.',
    date: 'Last updated: 30 December 2026',
    sections: [
      {
        title: 'Website and security',
        paragraphs: [
          "Cloudflare, Inc. serves our website and processes forms via Cloudflare Workers. This involves your IP address, time, requested URL including parameters, browser information, status code and any form content submitted. We limit form requests by IP address to prevent abuse.",
          "Supabase (Supabase Pte. Ltd.) also receives connection data when models, images or reviews are retrieved. It provides our database, file storage and administrator sign-in. We process access data, login identifiers and session data for secure operation, troubleshooting and protection against unauthorised access (Art. 6(1)(f) GDPR).",
        ],
      },
      {
        title: 'Enquiries and 3D configurator',
        paragraphs: [
          "We use information you give us by form, phone or email to handle your enquiry and follow up. Quotations you request and performance of your contract are based on Art. 6(1)(b) GDPR. Otherwise our legitimate interest is to answer requests and document business communications (Art. 6(1)(f) GDPR).",
          "The contact form stores your name, email, subject, message and optional phone number in Supabase. The configurator sends ASEA your first and last names, email, optional message and a PDF of your design including views and equipment. Your enquiry is non-binding. Required fields are needed to submit the form. You can also call us.",
          "Resend (Plus Five Five, Inc.) delivers the internal notification to our Google mailbox (Gmail) and the confirmation to you. Both include the PDF for configurator requests. Resend processes addresses, content, attachments and delivery data and reports a standard email data retention period of 30 days. This does not apply to mailbox copies.",
        ],
      },
      {
        title: 'Purchases and optional review requests',
        paragraphs: [
          "After a purchase we may store your name, email, purchase date, product, language and sales notes in Supabase to perform the contract (Art. 6(1)(b) GDPR). A website enquiry alone does not start review requests.",
          "Only with documented consent do we send up to three requests via Resend, no earlier than two, six and twelve months after purchase (Art. 6(1)(a) GDPR, § 174 Austrian TKG 2021). Unsubscribe in any message or contact us. Your choice does not affect the purchase.",
          "We store consent records, delivery status, opt-outs and hashes of personal link tokens. We match reviews to purchases using the link or email address to stop further requests after a match and prevent abuse (Art. 6(1)(f) GDPR). Please do not share personal links.",
        ],
      },
      {
        title: 'Reviews and photos',
        paragraphs: [
          "We review voluntary feedback in Supabase and use your contact details for questions. Our legitimate interests are responding to feedback and preventing abuse (Art. 6(1)(f) GDPR). Required fields are needed for submission. Your feedback may remain private.",
          "Only with consent and approval do we display your name or company, location, model, year, stars, text and optional photos publicly online (Art. 6(1)(a) GDPR). For personal links the name and purchase details come from the customer record. Email and phone fields are not published.",
          "With separate consent, choosing a photo uploads it immediately to public Supabase storage. Anyone with the file URL can access it before approval or if you abandon the form. Use only your own product photos without people, licence plates or location data. Please contact us to delete uploaded photos.",
        ],
      },
      {
        title: 'Browser storage',
        paragraphs: [
          "We store language choice (asea-lang) and map permission (asea-privacy-consent) locally until changed or cleared. The personal review token (asea-customer-review-token) stays in the tab’s session storage. Supabase stores administrator sessions locally until logout, invalidation or deletion.",
          "These functions support your requested preferences, record your choice and secure access (Art. 6(1)(f) GDPR, § 165(3) TKG 2021). Blocking storage may prevent preferences and sign-ins from being retained.",
        ],
      },
      {
        title: 'Google Maps and WhatsApp',
        paragraphs: [
          "The location map is optional. Only after consent does Google Ireland Limited receive your IP address and browser data and potentially use cookies and other identifiers (Art. 6(1)(a) GDPR, § 165(3) TKG 2021). Disable the map at any time using the privacy settings in the footer. Clear existing cookies in your browser.",
          "WhatsApp is an external link. Opening it connects you to WhatsApp Ireland Limited, which may process connection and usage data. If you message us we receive your number, profile details and message to handle your enquiry. Phone and email are alternatives.",
        ],
      },
      {
        title: 'Recipients and transfers outside the EEA',
        paragraphs: [
          "Access is limited to responsible staff, the providers described above and their technical subprocessors. Legal obligations may require disclosure to authorities and tax advisers. Hosting, support, email and Google services in particular may involve processing outside the EEA, including the US.",
          "Depending on the recipient, transfers may rely on a European Commission adequacy decision (Art. 45 GDPR, in the US only for covered certified organisations) or EU standard contractual clauses with necessary supplementary measures (Art. 46 GDPR). Contact us above for details and copies of applicable safeguards.",
        ],
      },
      {
        title: 'How long do we keep data?',
        paragraphs: [
          "Technical data is needed for diagnosing errors and abuse. Enquiry retention depends on completion of processing including foreseeable follow-up, and contract retention on performance including warranty obligations. Reviews are kept for assessment or the requested publication until withdrawal. Copies already shared online may be outside our control.",
          "We retain necessary evidence during applicable limitation periods or ongoing proceedings and suppression records as needed to prevent further mailings. Tax records generally have to be kept for seven years from the end of the relevant calendar year (§ 132 BAO, Art. 6(1)(c) GDPR). We do not make solely automated decisions with legal or similarly significant effects.",
        ],
      },
    ],
  },
  sk: {
    title: 'Zásady ochrany osobných údajov',
    subtitle: 'Konkrétne informácie o spracúvaní údajov na tejto webovej stránke ASEA.',
    controllerTitle: 'Prevádzkovateľ',
    controllerIntro: 'Za spracúvanie údajov na tejto webovej stránke zodpovedá:',
    phoneLabel: 'Telefón:',
    emailLabel: 'E-mail:',
    objection: 'Námietka a odvolanie súhlasu: Napíšte nám na uvedenú adresu. Proti spracúvaniu podľa čl. 6 ods. 1 písm. f GDPR môžete namietať z dôvodov svojej konkrétnej situácie, proti priamemu marketingu kedykoľvek bez dôvodu. Súhlas môžete kedykoľvek odvolať bez vplyvu na zákonnosť predchádzajúceho spracúvania.',
    rightsTitle: 'Vaše práva',
    rightsIntro: 'Podľa GDPR máte najmä tieto práva:',
    rights: [
      'Prístup k spracúvaným osobným údajom',
      'Oprava nesprávnych alebo neúplných údajov',
      'Vymazanie, pokiaľ neexistujú zákonné povinnosti uchovávania alebo dokazovania',
      'Obmedzenie spracúvania',
      'Prenosnosť údajov, ak je uplatniteľná',
      'Namietať proti spracúvaniu na základe oprávnených záujmov',
      'Odvolať udelený súhlas s účinkom do budúcnosti',
    ],
    authority:
      'Sťažnosť môžete podať aj rakúskemu úradu pre ochranu údajov: Österreichische Datenschutzbehörde, Barichgasse 40-42, 1030 Viedeň, dsb@dsb.gv.at.',
    date: 'Stav: 30. decembra 2026',
    sections: [
      {
        title: 'Webová stránka a bezpečnosť',
        paragraphs: [
          "Cloudflare, Inc. zabezpečuje prevádzku webu a spracúva formuláre cez Cloudflare Workers. Spracúva IP adresu, čas, URL vrátane parametrov, údaje prehliadača, stavový kód a odoslaný obsah. Počet požiadaviek obmedzujeme podľa IP adresy, aby sme zabránili zneužitiu.",
          "Pri načítaní modelov, obrázkov a hodnotení dostáva údaje o spojení aj Supabase (Supabase Pte. Ltd.). Poskytuje databázu, úložisko a prihlasovanie správcov. Prístupové údaje, identifikátory a údaje relácie slúžia na bezpečnú prevádzku, riešenie chýb a ochranu pred neoprávneným prístupom (čl. 6 ods. 1 písm. f GDPR).",
        ],
      },
      {
        title: 'Dopyty a 3D konfigurátor',
        paragraphs: [
          "Údaje z formulára, telefonátu alebo e-mailu používame na vybavenie dopytu a súvisiacich otázok. Ponuky na vašu žiadosť a plnenie vašej zmluvy vychádzajú z čl. 6 ods. 1 písm. b GDPR. Inak máme oprávnený záujem odpovedať a dokumentovať obchodnú komunikáciu (čl. 6 ods. 1 písm. f GDPR).",
          "Kontaktný formulár uloží do Supabase meno, e-mail, predmet, správu a prípadne telefón. Konfigurátor odošle spoločnosti ASEA meno, priezvisko, e-mail, voliteľnú správu a návrh v PDF s pohľadmi a vybavením. Dopyt je nezáväzný. Bez povinných údajov nemožno formulár odoslať. Môžete nám aj zavolať.",
          "Resend (Plus Five Five, Inc.) doručí správu do našej schránky Google (Gmail) a potvrdenie vám. Pri konfigurácii obe správy obsahujú PDF. Resend spracúva adresy, obsah, prílohy a údaje o doručení. Pre e-mailové údaje uvádza štandardnú lehotu 30 dní. Táto lehota sa netýka kópií v schránkach.",
        ],
      },
      {
        title: 'Nákup a dobrovoľné žiadosti o hodnotenie',
        paragraphs: [
          "Po nákupe môžeme v Supabase uchovávať meno, e-mail, dátum nákupu, produkt, jazyk a poznámky z predaja na plnenie zmluvy (čl. 6 ods. 1 písm. b GDPR). Samotný dopyt nespúšťa žiadosti o hodnotenie.",
          "Len so zdokumentovaným súhlasom posielame cez Resend najviac tri žiadosti, najskôr dva, šesť a dvanásť mesiacov po nákupe (čl. 6 ods. 1 písm. a GDPR, § 174 rakúskeho TKG 2021). Odhlásiť sa môžete v každej správe alebo priamo u nás. Rozhodnutie nemá vplyv na nákup.",
          "Ukladáme doklad o súhlase, stav odoslania, odhlásenie a kontrolné hodnoty osobných odkazov. Hodnotenia priraďujeme k nákupom cez odkaz alebo e-mail, aby sme zastavili ďalšie žiadosti a zabránili zneužitiu (čl. 6 ods. 1 písm. f GDPR). Osobné odkazy nezdieľajte.",
        ],
      },
      {
        title: 'Hodnotenia a fotografie',
        paragraphs: [
          "Dobrovoľnú spätnú väzbu kontrolujeme v Supabase a pri otázkach použijeme vaše kontaktné údaje. Naším oprávneným záujmom je vybavenie spätnej väzby a prevencia zneužitia (čl. 6 ods. 1 písm. f GDPR). Povinné údaje sú potrebné na odoslanie. Hodnotenie môže zostať interné.",
          "Meno alebo firmu, miesto, model, rok, hviezdičky, text a prípadné fotografie zverejníme na internete len so súhlasom a po schválení (čl. 6 ods. 1 písm. a GDPR). Pri osobnom odkaze preberáme meno a údaje o nákupe zo záznamu zákazníka. E-mail ani telefónne číslo nezverejňujeme.",
          "So samostatným súhlasom sa fotografia pri výbere ihneď nahrá do verejného úložiska Supabase. Kto pozná URL súboru, má k nemu prístup aj pred schválením alebo po prerušení formulára. Použite iba vlastné fotky produktov bez osôb, evidenčných čísel a údajov o polohe. O vymazanie nahratých obrázkov nás požiadajte.",
        ],
      },
      {
        title: 'Úložisko prehliadača',
        paragraphs: [
          "Voľbu jazyka (asea-lang) a povolenie mapy (asea-privacy-consent) ukladáme lokálne do zmeny alebo vymazania. Osobný kľúč hodnotenia (asea-customer-review-token) zostáva v úložisku relácie karty. Supabase uchováva reláciu správcu lokálne do odhlásenia, zneplatnenia alebo vymazania.",
          "Tieto funkcie zabezpečujú zvolené nastavenia, uchovanie rozhodnutia a bezpečný prístup (čl. 6 ods. 1 písm. f GDPR, § 165 ods. 3 TKG 2021). Blokovanie úložiska môže zabrániť uloženiu nastavení a prihlásenia.",
        ],
      },
      {
        title: 'Google Maps a WhatsApp',
        paragraphs: [
          "Mapa je voliteľná. Až po súhlase získa Google Ireland Limited vašu IP adresu a údaje prehliadača a môže používať cookies a iné identifikátory (čl. 6 ods. 1 písm. a GDPR, § 165 ods. 3 TKG 2021). Mapu môžete vypnúť v nastaveniach ochrany údajov v päte stránky. Existujúce cookies môžete vymazať v prehliadači.",
          "WhatsApp je externý odkaz. Až jeho otvorením sa spojíte s WhatsApp Ireland Limited, ktorá môže spracúvať údaje o spojení a používaní. Ak nám napíšete, na vybavenie dopytu dostaneme vaše číslo, profilové údaje a správu. Môžete použiť aj telefón alebo e-mail.",
        ],
      },
      {
        title: 'Príjemcovia a prenosy mimo EHP',
        paragraphs: [
          "Prístup majú poverení pracovníci, uvedení poskytovatelia služieb a ich technickí subdodávatelia. Zákonné povinnosti môžu vyžadovať poskytnutie údajov úradom a daňovým poradcom. Najmä hosting, podpora, e-mail a služby Google môžu zahŕňať spracúvanie mimo EHP, napríklad v USA.",
          "Podľa príjemcu prichádza do úvahy rozhodnutie Európskej komisie o primeranosti (čl. 45 GDPR, v USA len pre zahrnuté certifikované organizácie) alebo štandardné zmluvné doložky EÚ s potrebnými doplnkovými opatreniami (čl. 46 GDPR). O informácie a kópie príslušných záruk požiadajte na uvedenom kontakte.",
        ],
      },
      {
        title: 'Ako dlho uchovávame údaje?',
        paragraphs: [
          "Pri technických údajoch rozhoduje čas potrebný na objasnenie chýb a zneužitia. Dopyty uchovávame do vybavenia vrátane predvídateľných otázok, zmluvné údaje do splnenia záväzkov vrátane zodpovednosti za vady. Hodnotenia uchovávame na kontrolu alebo počas zverejnenia do odvolania súhlasu. Kópie na internete môžu byť mimo našej kontroly.",
          "Potrebné doklady uchovávame počas príslušných premlčacích lehôt alebo konaní a záznamy o odhlásení podľa potreby na zabránenie ďalším správam. Daňové doklady sa spravidla uchovávajú sedem rokov od konca príslušného kalendárneho roka (§ 132 BAO, čl. 6 ods. 1 písm. c GDPR). Neprijímame výlučne automatizované rozhodnutia s právnymi alebo podobne významnými účinkami.",
        ],
      },
    ],
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl md:text-2xl text-[#2f2f2d] mb-4 md:mb-6 pb-2 border-b border-[#dfd9cf]">{title}</h2>
      <div className="space-y-4 text-[#55524c] leading-relaxed">{children}</div>
    </section>
  );
}

export function PrivacyPage() {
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
            <Section title={copy.controllerTitle}>
              <p>{copy.controllerIntro}</p>
              <div className="mt-3 p-4 bg-[#f8f7f3] rounded-lg border border-[#dfd9cf] space-y-1.5">
                <p className="text-[#2f2f2d] font-medium">Verkaufsanhänger ASEA</p>
                <p>Alfred Erwin Gaffal</p>
                <p>Lahrndorf 34</p>
                <p>4240 Waldburg, AT</p>
                <p className="pt-2">
                  {copy.phoneLabel}{' '}
                  <a href="tel:+436644105007" className="text-[#79582e] underline">
                    +43 664 410 5 007
                  </a>
                </p>
                <p>
                  {copy.emailLabel}{' '}
                  <a href="mailto:asea.verwaltung@gmail.com" className="text-[#79582e] underline">
                    asea.verwaltung@gmail.com
                  </a>
                </p>
              </div>
            </Section>

            {copy.sections.map((section) => (
              <Section key={section.title} title={section.title}>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Section>
            ))}

            <Section title={copy.rightsTitle}>
              <p className="border-l-4 border-[#b08a57] pl-4 font-medium text-[#2f2f2d]">{copy.objection}</p>
              <p>{copy.rightsIntro}</p>
              <ul className="list-disc pl-5 space-y-2">
                {copy.rights.map((right) => (
                  <li key={right}>{right}</li>
                ))}
              </ul>
              <p>{copy.authority} <a className="underline" href="https://dsb.gv.at/">dsb.gv.at</a></p>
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
