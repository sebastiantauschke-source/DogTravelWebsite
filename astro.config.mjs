// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  // Site-URL wird für generierte kanonische Links / Sitemaps benötigt.
  // TODO: Vor dem Launch durch die echte Domain ersetzen.
  site: 'https://www.urlaub-mit-hund-blog.example',
  // "server": Seiten werden standardmäßig bei jeder Anfrage gerendert.
  // Wird für den Admin-Login und den Besucherzähler benötigt (Cookies/Sessions).
  // Öffentliche, statische Seiten (Startseite, Blogartikel, Impressum, ...)
  // setzen `export const prerender = true;`, um weiterhin als schnelle,
  // statische HTML-Dateien gebaut zu werden.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  vite: {
    plugins: [tailwindcss()],
  },
});
