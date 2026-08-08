// ============================================================================
// src/pages/api/track-visit.ts — Besucherzähler-Endpunkt (POST)
// ----------------------------------------------------------------------------
// Wird von einem kleinen Client-Script in Layout.astro auf jeder öffentlichen
// Seite aufgerufen (auch auf statisch vorgerenderten Seiten, da der Aufruf
// im Browser stattfindet und nicht von Astros Prerendering betroffen ist).
//
// Zählt nur EINMAL pro Tag und Browser (anhand eines nicht-identifizierenden
// Cookies "visit_counted_on" mit dem heutigen Datum als Wert), um grobe
// "Besucher pro Tag"-Zahlen statt reiner Seitenaufrufe zu erhalten. Es werden
// keine IP-Adressen oder sonstige personenbezogenen Daten gespeichert.
// ============================================================================
import type { APIRoute } from 'astro';
import { incrementTodayVisit } from '../../lib/visits';

export const prerender = false;

const VISIT_COOKIE_NAME = 'visit_counted_on';

export const POST: APIRoute = async (context) => {
  const today = new Date().toISOString().slice(0, 10);
  const alreadyCounted = context.cookies.get(VISIT_COOKIE_NAME)?.value === today;

  if (!alreadyCounted) {
    incrementTodayVisit();
    context.cookies.set(VISIT_COOKIE_NAME, today, {
      httpOnly: true,
      secure: import.meta.env.PROD,
      sameSite: 'lax',
      path: '/',
      // Läuft nach 24 Stunden ab, damit am nächsten Tag wieder gezählt wird.
      maxAge: 60 * 60 * 24,
    });
  }

  return new Response(null, { status: 204 });
};
