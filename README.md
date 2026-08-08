# Urlaub mit Hund — Reiseblog

Ein Reiseblog für die Zielgruppe **"Urlaub mit Hund"**, gebaut mit
[Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com).
Der Blog bewirbt Affiliate-Produkte mit rechtlich korrekter
"Werbung"-Kennzeichnung (Deutschland).

## 🚀 Projektstruktur

```text
/
├── scripts/
│   └── create-admin-credentials.mjs  # Einmaliges CLI-Setup für den Admin-Login
├── src/
│   ├── components/
│   │   └── ProductBox.astro       # Affiliate-Produktkarte mit "Werbung"-Label
│   ├── content/
│   │   └── blog/                  # Blogartikel als Markdown (*.md)
│   ├── content.config.ts          # Content-Collection-Schema (Frontmatter-Validierung)
│   ├── lib/
│   │   ├── auth.ts                # Passwort-Hashing, Session-Tokens, Rate-Limiting
│   │   └── visits.ts               # Anonymer Besucherzähler (JSON-Datei)
│   ├── middleware.ts              # Schützt /admin und /blog/builder vor Gästen
│   ├── layouts/
│   │   ├── Layout.astro           # Basis-Layout (Header/Footer, Besuchs-Tracking)
│   │   └── BlogPost.astro         # Template für einzelne Blogartikel
│   ├── pages/
│   │   ├── index.astro            # Startseite (statisch vorgerendert)
│   │   ├── impressum.astro        # Impressum (Pflichtangaben ausfüllen!)
│   │   ├── datenschutz.astro      # Datenschutzerklärung (prüfen/ergänzen!)
│   │   ├── admin/
│   │   │   ├── index.astro        # Admin-Dashboard mit Besucherzähler
│   │   │   └── login.astro        # Admin-Login-Formular
│   │   ├── api/
│   │   │   ├── track-visit.ts     # Nimmt anonyme Besuchszählungen entgegen
│   │   │   └── admin/
│   │   │       ├── login.ts       # Prüft Zugangsdaten, setzt Session-Cookie
│   │   │       └── logout.ts      # Löscht das Session-Cookie
│   │   └── blog/
│   │       ├── index.astro        # Blog-Übersicht ("Neuer Artikel"-Button nur für Admin)
│   │       ├── builder.astro      # Artikel-Builder (nur für eingeloggten Admin)
│   │       └── [...slug].astro    # Dynamische Route pro Artikel (statisch vorgerendert)
│   └── styles/
│       └── global.css             # Tailwind-Import + warme Farbpalette (@theme)
└── public/
    └── pictures/                  # Statische Bilder (Platzhalter ersetzen!)
```

## ✍️ Neuen Blogartikel anlegen

Neue Markdown-Datei unter `src/content/blog/mein-artikel.md` mit folgendem
Frontmatter anlegen:

```yaml
---
title: "Titel des Artikels"
description: "Kurzbeschreibung für SEO/Vorschau."
date: 2026-08-08
heroImage: "/pictures/mein-bild.jpg"
tags: ["Tag1", "Tag2"]
affiliateProducts:
  - name: "Produktname"
    url: "https://partner-shop.de/produkt"
    price: "19,99 €"
    image: "/pictures/produkt.jpg"
---

Artikeltext als Markdown ...
```

Die Felder werden automatisch gegen das Schema in
[`src/content.config.ts`](./src/content.config.ts) validiert.

## 🔐 Admin-Login & Artikel-Builder

Der "Neuen Artikel erstellen"-Button und der Artikel-Builder
(`/blog/builder`) sind hinter einem Login versteckt. Es gibt **ein einziges
Admin-Konto** und **keine Registrierungsmöglichkeit** — Zugangsdaten werden
ausschließlich lokal in `.env` (nicht versioniert) hinterlegt.

### Einmaliges Setup

```powershell
node scripts/create-admin-credentials.mjs <benutzername> <passwort>
```

Das Skript erzeugt einen Salt + Passwort-Hash (scrypt) sowie einen
`SESSION_SECRET` (falls noch nicht vorhanden) und schreibt beides nach
`.env`. Das Klartext-Passwort wird **nirgendwo** gespeichert. Danach den
Dev-Server neu starten, damit die `.env`-Werte geladen werden. Eine Vorlage
der benötigten Variablen liegt in [`.env.example`](./.env.example).

### Wie es funktioniert

- `src/middleware.ts` prüft bei jedem Request ein signiertes Session-Cookie
  (`admin_session`) und leitet nicht angemeldete Besucher bei `/admin` und
  `/blog/builder` auf `/admin/login` um.
- `src/pages/blog/builder.astro` prüft zusätzlich serverseitig
  ("Defense in Depth"), auch falls die Middleware übersprungen würde.
- Login-Versuche sind pro IP auf 5 Versuche / 15 Minuten begrenzt
  ([`src/lib/auth.ts`](./src/lib/auth.ts)).
- Auf `/blog` erscheint der "Neuen Artikel erstellen"-Button nur, wenn
  `Astro.locals.isAdmin` (gesetzt durch die Middleware) `true` ist.

## 📊 Besucherzähler

Jeder Seitenaufruf sendet einen anonymen Beacon an `/api/track-visit`
(kein Tracking von IP-Adressen, Cookies mit personenbezogenen Daten o. Ä.).
Max. eine Zählung pro Gerät und Tag (über ein nicht-identifizierendes
Cookie). Die Zahlen werden in `.data/visits.json` gespeichert (nicht
versioniert) und im Admin-Dashboard unter `/admin` als Tagesübersicht
angezeigt.

## ⚠️ Vor dem Live-Gang unbedingt erledigen

- **Impressum** ([`src/pages/impressum.astro`](./src/pages/impressum.astro)):
  Platzhalter durch echte Betreiberdaten ersetzen (§ 5 TMG).
- **Datenschutz** ([`src/pages/datenschutz.astro`](./src/pages/datenschutz.astro)):
  Von einem Datenschutzgenerator/Anwalt prüfen lassen, sobald Cookies,
  Analyse-Tools oder Newsletter eingesetzt werden.
- **Bilder**: Alle referenzierten Platzhalterbilder unter `public/pictures/`
  durch echte, lizenzierte Fotos ersetzen.
- **`site`-URL** in [`astro.config.mjs`](./astro.config.mjs) auf die echte
  Domain anpassen.
- **Admin-Zugangsdaten**: eigenes, sicheres Passwort über
  `node scripts/create-admin-credentials.mjs <benutzername> <passwort>`
  setzen (siehe Abschnitt "Admin-Login" oben) und `SESSION_SECRET`/`.env`
  niemals einchecken.
- **Hosting**: Die Seite nutzt jetzt `output: "server"` mit dem
  `@astrojs/node`-Adapter (für Cookies/Sessions). Beim Deployment muss der
  Node-Server laufen (`node ./dist/server/entry.mjs`), reines
  statisches Hosting reicht nicht mehr aus.

## 🧞 Befehle

Alle Befehle werden im Projekt-Root ausgeführt:

| Befehl            | Aktion                                       |
| :----------------- | :------------------------------------------- |
| `npm install`       | Installiert Abhängigkeiten                   |
| `npm run dev`       | Startet den Dev-Server unter `localhost:4321`|
| `npm run build`     | Erstellt die Produktions-Seite in `./dist/`  |
| `npm run preview`   | Vorschau des Builds lokal                    |

In VS Code steht außerdem der Task **"Astro: Dev Server"** zur Verfügung
(Terminal → Aufgabe ausführen).

