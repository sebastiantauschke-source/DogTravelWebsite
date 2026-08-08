// ============================================================================
// src/lib/auth.ts — Authentifizierungs-Helfer für den Admin-Bereich
// ----------------------------------------------------------------------------
// Es gibt bewusst NUR einen einzigen Admin-Account, dessen Zugangsdaten aus
// Umgebungsvariablen (.env) stammen. Es existiert KEINE Registrierungsroute —
// neue Accounts können nicht erstellt werden.
//
// Sicherheitskonzept:
// - Passwort wird NIE im Klartext gespeichert, sondern als scrypt-Hash
//   (Node-Crypto, salted) in ADMIN_PASSWORD_HASH / ADMIN_PASSWORD_SALT.
// - Sessions sind zustandslos (kein Server-Speicher nötig): Ein signiertes
//   Cookie enthält Ablaufzeit + HMAC-SHA256-Signatur mit SESSION_SECRET.
//   Ein Angreifer kann das Cookie ohne Kenntnis von SESSION_SECRET weder
//   fälschen noch verlängern.
// - Das Cookie selbst wird HttpOnly + SameSite=Lax (+ Secure in Produktion)
//   gesetzt (siehe middleware.ts / api/admin/login.ts), damit clientseitiges
//   JavaScript es nicht auslesen kann (XSS-Schutz) und es nicht ungefragt
//   bei Cross-Site-Requests mitgeschickt wird (CSRF-Schutz).
// ============================================================================
import { randomBytes, scryptSync, timingSafeEqual, createHmac } from 'node:crypto';

export const SESSION_COOKIE_NAME = 'admin_session';
// Session-Gültigkeit: 7 Tage. Danach muss sich der Admin erneut anmelden.
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function getRequiredEnv(name: string): string {
  const value = import.meta.env[name];
  if (!value) {
    throw new Error(
      `Umgebungsvariable "${name}" fehlt. Bitte "node scripts/create-admin-credentials.mjs <benutzer> <passwort>" ausführen und die Ausgabe in die .env-Datei übernehmen.`,
    );
  }
  return value;
}

/** Hasht ein Passwort mit scrypt + zufälligem Salt (Hex-kodiert). */
export function hashPassword(password: string, saltHex?: string): { hash: string; salt: string } {
  const salt = saltHex ?? randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
}

/** Prüft ein eingegebenes Passwort gegen den gespeicherten Hash (zeitkonstant). */
export function verifyPassword(password: string, saltHex: string, expectedHashHex: string): boolean {
  const actualHash = scryptSync(password, saltHex, 64);
  const expectedHash = Buffer.from(expectedHashHex, 'hex');
  if (actualHash.length !== expectedHash.length) return false;
  return timingSafeEqual(actualHash, expectedHash);
}

/** Prüft Benutzername + Passwort gegen die in .env hinterlegten Admin-Zugangsdaten. */
export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUsername = getRequiredEnv('ADMIN_USERNAME');
  const salt = getRequiredEnv('ADMIN_PASSWORD_SALT');
  const hash = getRequiredEnv('ADMIN_PASSWORD_HASH');

  // Benutzernamen zeitkonstant vergleichen, um Timing-Angriffe zu vermeiden.
  const usernameMatches =
    username.length === expectedUsername.length &&
    timingSafeEqual(Buffer.from(username), Buffer.from(expectedUsername));

  // Passwort IMMER prüfen (auch bei falschem Benutzernamen), damit die
  // Antwortzeit nicht verrät, ob der Benutzername korrekt war.
  const passwordMatches = verifyPassword(password, salt, hash);

  return usernameMatches && passwordMatches;
}

/** Erstellt ein signiertes, zustandsloses Session-Token (Payload + HMAC-Signatur). */
export function createSessionToken(): string {
  const secret = getRequiredEnv('SESSION_SECRET');
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp: expiresAt })).toString(
    'base64url',
  );
  const signature = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

/** Verifiziert Signatur + Ablaufzeit eines Session-Tokens aus dem Cookie. */
export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getRequiredEnv('SESSION_SECRET');
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;

  const expectedSignature = createHmac('sha256', secret).update(payload).digest('base64url');
  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (sigBuffer.length !== expectedBuffer.length || !timingSafeEqual(sigBuffer, expectedBuffer)) {
    return false;
  }

  try {
    const { exp } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    return typeof exp === 'number' && Date.now() < exp;
  } catch {
    return false;
  }
}

export const SESSION_COOKIE_MAX_AGE = SESSION_MAX_AGE_SECONDS;

// ----------------------------------------------------------------------------
// Einfaches In-Memory-Rate-Limiting gegen Brute-Force-Login-Versuche.
// Begrenzung: max. 5 Fehlversuche pro IP innerhalb von 15 Minuten.
// Hinweis: Der Zähler lebt nur im Arbeitsspeicher des Node-Prozesses und wird
// bei einem Server-Neustart zurückgesetzt — für einen kleinen Blog mit einem
// einzigen Admin ausreichend.
// ----------------------------------------------------------------------------
const LOGIN_ATTEMPT_LIMIT = 5;
const LOGIN_ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const loginAttempts = new Map<string, { count: number; windowStart: number }>();

/** Gibt true zurück, wenn die IP aktuell gesperrt ist (zu viele Fehlversuche). */
export function isRateLimited(ip: string): boolean {
  const entry = loginAttempts.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.windowStart > LOGIN_ATTEMPT_WINDOW_MS) {
    loginAttempts.delete(ip);
    return false;
  }
  return entry.count >= LOGIN_ATTEMPT_LIMIT;
}

/** Registriert einen fehlgeschlagenen Login-Versuch für die angegebene IP. */
export function registerFailedLoginAttempt(ip: string): void {
  const entry = loginAttempts.get(ip);
  if (!entry || Date.now() - entry.windowStart > LOGIN_ATTEMPT_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, windowStart: Date.now() });
  } else {
    entry.count += 1;
  }
}

/** Setzt den Fehlversuch-Zähler nach erfolgreichem Login zurück. */
export function clearLoginAttempts(ip: string): void {
  loginAttempts.delete(ip);
}
