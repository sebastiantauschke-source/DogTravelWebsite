// ============================================================================
// src/lib/visits.ts — Besucherzähler-Speicher
// ----------------------------------------------------------------------------
// Speichert Besuchszahlen pro Tag (Format YYYY-MM-DD) in einer einfachen
// JSON-Datei (.data/visits.json, außerhalb von public/ und via .gitignore
// vom Git-Repository ausgeschlossen).
//
// Datenschutz: Es werden ausschließlich anonyme Tageszähler gespeichert —
// keine IP-Adressen, keine Cookies mit personenbezogenen Daten, keine
// Nutzer-IDs. Das macht diesen einfachen Zähler DSGVO-freundlich und
// erfordert i. d. R. keinen Cookie-Consent-Banner (das nicht-identifizierende
// "bereits gezählt"-Cookie dient nur der technischen Vermeidung von
// Mehrfachzählung und speichert keine Nutzerinformationen).
//
// Nebenläufigkeit: Da Lesen+Schreiben synchron (fs.*Sync) und ohne await
// dazwischen erfolgen, kann der Node-Event-Loop nicht zwischen zwei
// parallelen Anfragen umschalten — Race Conditions sind dadurch ausgeschlossen.
// ============================================================================
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = resolve(__dirname, '..', '..', '.data');
const visitsFilePath = resolve(dataDir, 'visits.json');

type VisitsByDate = Record<string, number>;

function readVisits(): VisitsByDate {
  if (!existsSync(visitsFilePath)) return {};
  try {
    return JSON.parse(readFileSync(visitsFilePath, 'utf-8'));
  } catch {
    return {};
  }
}

function writeVisits(data: VisitsByDate): void {
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }
  writeFileSync(visitsFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

/** Heutiges Datum im Format YYYY-MM-DD (lokale Zeitzone des Servers). */
function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Erhöht den Besucherzähler für den heutigen Tag um 1. */
export function incrementTodayVisit(): void {
  const visits = readVisits();
  const key = todayKey();
  visits[key] = (visits[key] ?? 0) + 1;
  writeVisits(visits);
}

/** Liefert alle Tageszähler absteigend nach Datum sortiert + Gesamtsumme. */
export function getVisitStats(): { total: number; byDate: Array<{ date: string; count: number }> } {
  const visits = readVisits();
  const byDate = Object.entries(visits)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const total = byDate.reduce((sum, entry) => sum + entry.count, 0);
  return { total, byDate };
}
