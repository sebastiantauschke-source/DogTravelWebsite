#!/usr/bin/env node
// ============================================================================
// scripts/create-admin-credentials.mjs
// ----------------------------------------------------------------------------
// Einmalig auszuführendes Setup-Skript, das die Admin-Zugangsdaten für den
// Login-Bereich erzeugt und in die .env-Datei schreibt.
//
// Verwendung:
//   node scripts/create-admin-credentials.mjs <benutzername> <passwort>
//
// Das Passwort wird NIEMALS im Klartext gespeichert — es wird sofort mit
// scrypt + zufälligem Salt gehasht. Nur Benutzername, Salt und Hash landen
// in der .env-Datei (die laut .gitignore nicht eingecheckt wird).
//
// Ein SESSION_SECRET (für signierte Login-Cookies) wird beim ersten Aufruf
// automatisch erzeugt, falls noch keines existiert.
// ============================================================================
import { randomBytes, scryptSync } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, '..', '.env');

const [, , username, password] = process.argv;

if (!username || !password) {
  console.error('Verwendung: node scripts/create-admin-credentials.mjs <benutzername> <passwort>');
  process.exit(1);
}

if (password.length < 8) {
  console.error('Fehler: Das Passwort sollte mindestens 8 Zeichen lang sein.');
  process.exit(1);
}

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(password, salt, 64).toString('hex');

// Bestehende .env-Datei einlesen (falls vorhanden), um andere Variablen nicht zu überschreiben.
let existingLines = [];
if (existsSync(envPath)) {
  existingLines = readFileSync(envPath, 'utf-8').split('\n');
}

/** Setzt oder ersetzt eine Variable in den vorhandenen .env-Zeilen. */
function upsertVar(lines, key, value) {
  const index = lines.findIndex((line) => line.startsWith(`${key}=`));
  const newLine = `${key}=${value}`;
  if (index !== -1) {
    lines[index] = newLine;
  } else {
    lines.push(newLine);
  }
  return lines;
}

let lines = existingLines.filter((line) => line.trim().length > 0);
lines = upsertVar(lines, 'ADMIN_USERNAME', username);
lines = upsertVar(lines, 'ADMIN_PASSWORD_HASH', hash);
lines = upsertVar(lines, 'ADMIN_PASSWORD_SALT', salt);

// SESSION_SECRET nur erzeugen, wenn noch keins existiert (sonst würden alle
// bestehenden Logins ungültig, was aber beim Passwort-Reset ok ist — hier
// bewahren wir ein vorhandenes Secret, falls nur das Passwort geändert wird).
const hasSessionSecret = lines.some((line) => line.startsWith('SESSION_SECRET='));
if (!hasSessionSecret) {
  lines = upsertVar(lines, 'SESSION_SECRET', randomBytes(32).toString('hex'));
}

writeFileSync(envPath, lines.join('\n') + '\n', 'utf-8');

console.log('✅ Admin-Zugangsdaten wurden in .env gespeichert.');
console.log(`   Benutzername: ${username}`);
console.log('   Passwort wurde gehasht gespeichert (nicht im Klartext).');
console.log('\nBitte den Dev-Server neu starten, damit die .env-Änderungen geladen werden.');
