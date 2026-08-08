// ============================================================================
// src/pages/api/admin/login.ts — Login-Endpunkt (POST)
// ----------------------------------------------------------------------------
// Nimmt Benutzername + Passwort aus einem klassischen HTML-Formular entgegen
// (kein JavaScript nötig), prüft sie gegen die in .env hinterlegten
// Admin-Zugangsdaten und setzt bei Erfolg ein signiertes, HttpOnly-Cookie.
//
// Sicherheitsmaßnahmen:
// - Rate-Limiting pro IP (siehe src/lib/auth.ts) gegen Brute-Force.
// - Generische Fehlermeldung (verrät nicht, ob Benutzername oder Passwort
//   falsch war).
// - Cookie: HttpOnly (kein Zugriff per JS/XSS), SameSite=Lax (CSRF-Schutz),
//   Secure in Produktion (nur über HTTPS übertragen).
// ============================================================================
import type { APIRoute } from 'astro';
import {
  verifyAdminCredentials,
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_MAX_AGE,
  isRateLimited,
  registerFailedLoginAttempt,
  clearLoginAttempts,
} from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  const clientIp = context.clientAddress ?? 'unknown';

  if (isRateLimited(clientIp)) {
    return context.redirect('/admin/login?error=rate_limited');
  }

  const formData = await context.request.formData();
  const username = String(formData.get('username') ?? '');
  const password = String(formData.get('password') ?? '');

  let isValid = false;
  try {
    isValid = verifyAdminCredentials(username, password);
  } catch {
    // Fehlende Umgebungsvariablen (Admin-Zugangsdaten noch nicht eingerichtet).
    return context.redirect('/admin/login?error=not_configured');
  }

  if (!isValid) {
    registerFailedLoginAttempt(clientIp);
    return context.redirect('/admin/login?error=invalid');
  }

  clearLoginAttempts(clientIp);

  context.cookies.set(SESSION_COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_COOKIE_MAX_AGE,
  });

  return context.redirect('/admin');
};
