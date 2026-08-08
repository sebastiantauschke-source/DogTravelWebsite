// ============================================================================
// src/middleware.ts — Schutz des Admin-Bereichs
// ----------------------------------------------------------------------------
// Läuft bei jeder auf Anfrage gerenderten Seite (siehe on-demand rendering in
// Astro). Prerenderte (statische) Seiten sind NICHT betroffen, da diese
// bereits beim Build erzeugt werden.
//
// Aufgaben:
// 1. Prüft das Admin-Session-Cookie und stellt das Ergebnis über
//    `Astro.locals.isAdmin` für alle Seiten bereit (z. B. um den
//    "Neuen Artikel erstellen"-Button nur für Admins anzuzeigen).
// 2. Blockiert den Zugriff auf geschützte Routen (Artikel-Builder,
//    Admin-Dashboard) für nicht angemeldete Besucher und leitet sie zur
//    Login-Seite um.
// ============================================================================
import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE_NAME, verifySessionToken } from './lib/auth';

// Routen, die einen gültigen Admin-Login voraussetzen.
const PROTECTED_PATHS = ['/blog/builder', '/blog/edit', '/admin', '/api/admin/posts'];
// Ausnahme: Die Login-Seite selbst darf ohne Login erreichbar sein.
const PUBLIC_ADMIN_PATHS = ['/admin/login'];

export const onRequest = defineMiddleware((context, next) => {
  const sessionCookie = context.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isAdmin = verifySessionToken(sessionCookie);
  context.locals.isAdmin = isAdmin;

  const { pathname } = context.url;
  const isPublicAdminPath = PUBLIC_ADMIN_PATHS.some((path) => pathname.startsWith(path));
  const isProtected = !isPublicAdminPath && PROTECTED_PATHS.some((path) => pathname.startsWith(path));

  if (isProtected && !isAdmin) {
    return context.redirect('/admin/login');
  }

  return next();
});
