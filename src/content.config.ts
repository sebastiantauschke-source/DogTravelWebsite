// ============================================================================
// Content Collections Konfiguration
// ----------------------------------------------------------------------------
// Definiert die Struktur (Schema) für unsere Blogbeiträge unter src/content/blog/.
// Astro validiert beim Build automatisch jedes Frontmatter gegen dieses Schema
// (zod) -- Tippfehler oder fehlende Pflichtfelder führen zu einem Build-Fehler,
// was uns vor kaputten Seiten schützt.
//
// Erweiterbar: Neue Felder hier ergänzen (z. B. `author`, `region`, `season`)
// und anschließend im BlogPost-Layout / in den Seiten nutzen.
// ============================================================================
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Schema für ein einzelnes Affiliate-Produkt, das in einem Blogpost beworben wird.
const affiliateProductSchema = z.object({
  /** Anzeigename des Produkts, z. B. "Faltbare Hunde-Trinkflasche" */
  name: z.string(),
  /** Affiliate-Link zum Produkt (Partnerprogramm-URL) */
  url: z.string().url(),
  /** Preis als Anzeige-String, z. B. "19,99 €" (bewusst String statt Zahl wegen Formatierung/Währung) */
  price: z.string(),
  /** Pfad/URL zum Produktbild */
  image: z.string(),
});

const blog = defineCollection({
  // "glob"-Loader liest alle Markdown-/MDX-Dateien im angegebenen Ordner ein.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Datum im Frontmatter wird als String geschrieben (z. B. 2026-08-08)
    // und hier automatisch in ein echtes Date-Objekt umgewandelt.
    date: z.coerce.date(),
    // Pfad zum großformatigen Titelbild (z. B. "/pictures/mein-bild.jpg")
    heroImage: z.string(),
    // Freie Schlagworte zur Kategorisierung, z. B. ["Ostsee", "Wandern"]
    tags: z.array(z.string()).default([]),
    // Liste beworbener Affiliate-Produkte (optional, da nicht jeder Post welche hat)
    affiliateProducts: z.array(affiliateProductSchema).default([]),
  }),
});

export const collections = { blog };
