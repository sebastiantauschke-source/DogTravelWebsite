// ============================================================================
// src/pages/api/admin/logout.ts — Logout-Endpunkt (POST)
// ----------------------------------------------------------------------------
// Löscht das Admin-Session-Cookie und leitet zur Startseite zurück.
// ============================================================================
import type { APIRoute } from 'astro';
import { SESSION_COOKIE_NAME } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  context.cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
  return context.redirect('/');
};
