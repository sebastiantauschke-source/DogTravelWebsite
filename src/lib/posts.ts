// ============================================================================
// src/lib/posts.ts — Server-seitiges Bearbeiten/Löschen von Blogartikeln
// ----------------------------------------------------------------------------
// Erlaubt dem Admin-Bereich, bestehende Markdown-Dateien unter
// src/content/blog/ direkt auf dem Server zu überschreiben oder zu löschen.
//
// Sicherheit: Jede Funktion validiert den übergebenen Slug streng gegen ein
// Whitelist-Muster (nur Kleinbuchstaben, Ziffern, Bindestriche), BEVOR er in
// einen Dateipfad eingebaut wird. Das verhindert Path-Traversal-Angriffe
// (z. B. slug = "../../../wichtige-datei"), da ohne diese Prüfung ein
// Angreifer beliebige Dateien im Projekt überschreiben oder löschen könnte.
//
// WICHTIG (Produktions-Hinweis): Astro Content Collections werden beim Build
// einmalig in einen unveränderlichen Snapshot geladen (ImmutableDataStore).
// Im Dev-Server (`npm run dev`) werden Änderungen an den .md-Dateien sofort
// erkannt und neu eingelesen. In einer bereits gebauten Produktionsversion
// (`npm run build` + laufender Node-Server) wirken sich Änderungen an den
// Dateien dagegen erst nach einem erneuten Build + Neustart aus.
// ============================================================================
import { writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BLOG_DIR = resolve(__dirname, '..', 'content', 'blog');

// Nur Kleinbuchstaben/Ziffern, durch einzelne Bindestriche getrennt (z. B. "mein-artikel").
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface AffiliateProductInput {
  name: string;
  url: string;
  price: string;
  image: string;
}

export interface PostFields {
  title: string;
  description: string;
  /** Datum im Format YYYY-MM-DD */
  date: string;
  tags: string[];
  heroImage: string;
  content: string;
  affiliateProducts: AffiliateProductInput[];
}

/** Prüft, ob ein Slug dem erlaubten Muster entspricht (Schutz vor Path Traversal). */
export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

/**
 * Liefert den absoluten Dateipfad zu einem Artikel-Slug, aber NUR wenn der
 * Slug gültig ist. Gibt sonst `null` zurück, statt einen unsicheren Pfad zu
 * bauen, der außerhalb von src/content/blog/ liegen könnte.
 */
function getPostFilePath(slug: string): string | null {
  if (!isValidSlug(slug)) return null;
  return resolve(BLOG_DIR, `${slug}.md`);
}

/** Escaped doppelte Anführungszeichen, damit YAML-Strings gültig bleiben. */
function escapeYaml(value: string): string {
  return value.replace(/"/g, '\\"');
}

/**
 * Erkennt versehentlich eingegebene Windows-Dateipfade (z. B. "C:\Users\...\public\pictures\bild.jpg")
 * und wandelt sie in web-relative Pfade um (gleiche Logik wie im
 * Artikel-Builder, siehe src/pages/blog/builder.astro). Verhindert kaputtes
 * YAML durch Backslashes, die als Escape-Zeichen interpretiert würden.
 */
function normalizeImagePath(value: string): string {
  const trimmed = value.trim();
  if (!/^[a-zA-Z]:\\/.test(trimmed) && !trimmed.includes('\\')) {
    return trimmed;
  }
  const normalized = trimmed.replace(/\\/g, '/');
  const publicIndex = normalized.toLowerCase().lastIndexOf('public/');
  const relevant =
    publicIndex !== -1 ? normalized.slice(publicIndex + 'public/'.length) : (normalized.split('/').pop() ?? normalized);
  return `/${relevant.replace(/^\/+/, '')}`;
}

/** Baut den vollständigen Markdown-Inhalt (Frontmatter + Text) aus Formularfeldern. */
function buildMarkdown(fields: PostFields): string {
  const lines = ['---'];
  lines.push(`title: "${escapeYaml(fields.title)}"`);
  lines.push(`description: "${escapeYaml(fields.description)}"`);
  lines.push(`date: ${fields.date}`);
  lines.push(`heroImage: "${escapeYaml(normalizeImagePath(fields.heroImage))}"`);
  lines.push(
    fields.tags.length
      ? `tags: [${fields.tags.map((tag) => `"${escapeYaml(tag)}"`).join(', ')}]`
      : 'tags: []',
  );

  const products = fields.affiliateProducts.filter((product) => product.name && product.url);
  if (products.length) {
    lines.push('affiliateProducts:');
    products.forEach((product) => {
      lines.push(`  - name: "${escapeYaml(product.name)}"`);
      lines.push(`    url: "${escapeYaml(product.url)}"`);
      lines.push(`    price: "${escapeYaml(product.price)}"`);
      lines.push(`    image: "${escapeYaml(normalizeImagePath(product.image))}"`);
    });
  } else {
    lines.push('affiliateProducts: []');
  }
  lines.push('---');

  return `${lines.join('\n')}\n\n${fields.content.trim()}\n`;
}

/**
 * Überschreibt einen bestehenden Artikel mit neuen Daten. Der Slug (und damit
 * die URL des Artikels) bleibt dabei unverändert.
 * Gibt `false` zurück, wenn der Slug ungültig ist oder die Datei nicht existiert.
 */
export function updatePost(slug: string, fields: PostFields): boolean {
  const filePath = getPostFilePath(slug);
  if (!filePath || !existsSync(filePath)) return false;
  writeFileSync(filePath, buildMarkdown(fields), 'utf-8');
  return true;
}

/**
 * Löscht einen Artikel unwiderruflich.
 * Gibt `false` zurück, wenn der Slug ungültig ist oder die Datei nicht existiert.
 */
export function deletePost(slug: string): boolean {
  const filePath = getPostFilePath(slug);
  if (!filePath || !existsSync(filePath)) return false;
  unlinkSync(filePath);
  return true;
}
