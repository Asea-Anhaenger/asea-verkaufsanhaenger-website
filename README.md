# ASEA Verkaufsanhänger Website

Dieses Projekt ist die React/Vite-Version des Figma-Make-Exports für die ASEA Verkaufsanhänger Website. Die Seiten, Animationen, UI-Komponenten, Admin-Ansichten und Übersetzungen wurden übernommen und für GitHub und Cloudflare Workers vorbereitet. Unter `/konfigurator` befindet sich die technische und visuelle Grundversion des neuen ASEA-Innenraum-Konfigurators.

## Entwicklung

```bash
npm install
npm run dev
```

Mit `npm run build` wird die Produktionsversion im Ordner `dist` erstellt.

## Supabase Einrichten

Die Kundenreferenzen und Kontaktanfragen können in Supabase gespeichert werden. Dafür ist vorbereitet:

- `src/app/lib/supabase.ts`: Verbindung zu Supabase
- `src/app/lib/referencesRepository.ts`: Laden, Anlegen, Bearbeiten und Löschen von Referenzen
- `src/app/lib/contactRequestsRepository.ts`: Speichern, Laden und Statuspflege von Kontaktanfragen
- `src/app/lib/customersRepository.ts`: Admin-Verwaltung echter Käufer
- `supabase/references.sql`: Datenbanktabelle `customer_references`, Eingänge/Freigabe und Sicherheitsregeln
- `supabase/contact_requests.sql`: Datenbanktabelle `contact_requests`, Kontakt-Eingänge und Sicherheitsregeln
- `supabase/customer_followups.sql`: Kundenverwaltung, sichere Bewertungslinks, Bewertungsabgleich, Follow-up-Reminder, Opt-out und RLS
- `.env.example`: Vorlage für deine lokalen Supabase-Zugangsdaten

### 1. Supabase Projekt erstellen

1. Gehe zu Supabase und erstelle ein neues Projekt.
2. Öffne im Projekt `Project Settings` > `API`.
3. Kopiere:
   - Project URL
   - anon public key

### 2. Admin User erstellen

1. Öffne in Supabase `Authentication` > `Users`.
2. Lege einen User mit deiner Admin-E-Mail und einem sicheren Passwort an.
3. Aktiviere die E-Mail-Bestätigung oder bestätige den User manuell im Supabase-Dashboard.
4. Der User ist dadurch noch nicht automatisch Admin. Die Freigabe erfolgt erst in Schritt 3 über die Tabelle `admin_users`.

### 3. Tabelle und Berechtigungen anlegen

1. Öffne `supabase/references.sql`.
2. Kopiere die komplette SQL-Datei.
3. Öffne in Supabase den `SQL Editor`.
4. Führe die SQL aus.
5. Öffne danach `supabase/contact_requests.sql`, kopiere die komplette Datei und führe sie ebenfalls im SQL Editor aus.
6. Öffne danach `supabase/customer_followups.sql`, kopiere die komplette Datei und führe sie ebenfalls im SQL Editor aus.
7. Gib den Admin-User einmalig frei. Dafür im SQL Editor ausführen und die E-Mail ersetzen:

```sql
insert into public.admin_users (user_id, email, role, active)
select id, email, 'owner', true
from auth.users
where email = 'deine-admin-mail@example.com'
on conflict (user_id) do update set
  email = excluded.email,
  role = excluded.role,
  active = true,
  updated_at = now();
```

Danach gilt:

- Besucher dürfen nur sichtbare Referenzen lesen.
- Öffentliche Referenzen werden nur mit öffentlichen Spalten ohne Rückfrage-E-Mail und Telefonnummer gelesen.
- Besucher dürfen neue Referenzen einreichen, diese bleiben zuerst im Status `pending`.
- Besucher dürfen Kontaktanfragen erstellen, aber keine fremden Kontaktanfragen lesen.
- Der Admin sieht neue Kontaktanfragen und neue Referenzen im Tab `Eingänge`.
- Der Admin verwaltet echte Käufer im Tab `Kunden`.
- Kontaktanfragen können dort als gelesen, für später aufgehoben oder als per E-Mail beantwortet markiert werden.
- Kunden-Follow-ups werden nur gesendet, wenn eine zulässige Versandberechtigung dokumentiert ist.
- Automatische Bewertungslinks verwenden einen zufälligen Token; in Supabase wird nur dessen Hash gespeichert.
- Bewertungen werden intern Kunden zugeordnet, aber private Felder bleiben öffentlich ausgeschlossen.
- Erst freigegebene Referenzen mit Status `approved` und `sichtbar = true` erscheinen öffentlich.
- Nur User, die in `admin_users` aktiv freigegeben sind, können den Adminbereich nutzen.

## Kontakt und Konfiguration

Das Kontaktformular speichert die Anfrage in Supabase und ruft anschließend
`/api/send-contact` auf. Der Konfigurator sendet die Planung als PDF über
`/api/send-configuration`. Beide Routen laufen im Cloudflare Worker und senden
über Resend jeweils eine interne Nachricht und eine Bestätigung an die angegebene Adresse.
Sie lösen keine Bewertungsmails aus. Siehe [Prüfliste](docs/recht-pruefliste.md).

Benötigte serverseitige Variablen:

- `RESEND_API_KEY`
- `FOLLOWUP_FROM_EMAIL`
- `FOLLOWUP_REPLY_TO_EMAIL`

Optional können für den Konfigurator eigene Werte mit
`CONFIGURATOR_FROM_EMAIL` und `CONFIGURATOR_INTERNAL_RECIPIENT` gesetzt werden.
Ohne sie werden die bereits vorhandenen Follow-up-Adressen verwendet.

### 4. Lokale `.env` Datei anlegen

Lege im Projektordner eine Datei `.env` an:

```env
VITE_SUPABASE_URL=https://dein-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=dein-anon-public-key
```

Dann lokal starten:

```bash
npm install
npm run dev
```

### 5. Cloudflare Workers

Nur `VITE_SUPABASE_URL` und `VITE_SUPABASE_ANON_KEY` sind öffentliche Build-Variablen.
Die übrigen Werte aus `.env.example` gehören in die Laufzeitkonfiguration.
`SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`, `RESEND_API_KEY` und das Vorschaupasswort
`PREVIEW_PASSWORD` als Geheimnisse speichern, niemals mit `VITE_` beginnen lassen.

## Veröffentlichung

```bash
npm ci
npm test
npm run build:cloudflare
```

Der Worker baut auf dem Zweig `cloudflare-preview` auf. Cloudflare veröffentlicht
mit `npx wrangler deploy`. Die Zeitpläne stehen in `wrangler.jsonc`. Der Worker
liest Pfade, Header und die Zuordnung der Zeitpläne aus `vercel.json`.
Keinen zweiten Versandzeitplan aktivieren. Vercel Analytics und Speed Insights
werden nicht geladen. Die Google-Karte erfordert eine eigene Freigabe.

## Ordnerstruktur

```text
asea-verkaufsanhaenger-website/
  index.html                Vite/React-Einstieg
  package.json              Abhängigkeiten und Build-Skripte
  package-lock.json         Exakte npm-Versionen
  docs/                     Technische Dokumentation, z. B. Kunden-Follow-up-System
  supabase/                 SQL-Dateien für Datenbank und Policies
  api/                      Serverfunktionen und Cron-Endpunkte
  vercel.json               Routing, Header und Job-Zuordnung
  src/
    main.tsx                React-Einstieg
    imports/                Lokale Bilder, aktuell das ASEA-Logo
    styles/                 Globale Styles, Tailwind und Theme-Dateien
    app/
      App.tsx               Hauptnavigation, Seitenwechsel und Admin-Session
      lib/                  Supabase-Verbindung und Datenbankzugriffe
      components/
        pages/              Website-Seiten
        pages/              Website-Seiten inklusive Konfigurator-Statusseite
        admin/              Admin-Bereiche für Modelle und Referenzen
        ui/                 Wiederverwendbare UI-Basiskomponenten
        figma/              Bild-Hilfskomponente aus dem Export
      context/              Admin-Daten und Sprache
      translations/         Deutsche, englische und slowakische Texte
  dist/                     Wird beim Build automatisch neu erzeugt
```

## Nicht für GitHub hochladen

Diese Ordner werden durch `.gitignore` ausgeschlossen und sollen nicht manuell mit ins Repository:

- `node_modules/`
- `dist/`
- `.vite/`
- `.vercel/`
- `.env`

## Hinweis

Die Website nutzt lokale React-Komponenten und lokale Build-Assets. Einige Bilder auf den Inhaltsseiten sind weiterhin externe ASEA-Webbilder, so wie sie im Figma-Make-Export hinterlegt waren.
