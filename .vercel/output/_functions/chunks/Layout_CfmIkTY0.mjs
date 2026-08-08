import { _ as createRenderInstruction, g as addAttribute, h as renderHead, s as renderSlot, u as renderTemplate, w as createAstro } from "./server_BPWtsa9H.mjs";
import { t as createComponent } from "./compiler_W8LXiscp.mjs";
//#region node_modules/astro/dist/runtime/server/render/script.js
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
//#endregion
//#region src/layouts/Layout.astro
createAstro("https://www.urlaub-mit-hund-blog.example");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, description = "Reisetipps, Urlaubsziele und Ausrüstung für Urlaub mit Hund." } = Astro.props;
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	return renderTemplate`<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="description"${addAttribute(description, "content")}><title>${title} | Urlaub mit Hund</title>${renderHead($$result)}</head><body class="flex min-h-screen flex-col"><!-- ================= HEADER ================= --><header class="bg-cream-50/95 sticky top-0 z-50 border-b border-brand-100 backdrop-blur"><div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"><!-- Logo --><a href="/" class="flex items-center gap-2"><!-- TODO: Platzhalter-Logo — später durch echtes Logo-Bild/SVG ersetzen --><span class="text-2xl" aria-hidden="true">🐾</span><span class="font-heading text-xl font-bold text-brand-800">Urlaub mit Hund</span></a><!-- Navigation --><nav aria-label="Hauptnavigation"><ul class="flex items-center gap-6 font-medium text-brand-700">${[
		{
			href: "/",
			label: "Start"
		},
		{
			href: "/blog",
			label: "Blog"
		},
		{
			href: "/#kategorien",
			label: "Reiseziele"
		}
	].map((link) => renderTemplate`<li><a${addAttribute(link.href, "href")} class="hover:text-terracotta-600">${link.label}</a></li>`)}</ul></nav></div></header><!-- ================= CONTENT ================= --><main class="flex-1">${renderSlot($$result, $$slots["default"])}</main><!-- ================= FOOTER ================= --><footer class="mt-16 bg-brand-900 text-brand-100"><div class="mx-auto max-w-6xl px-4 py-10 sm:px-6"><div class="flex flex-col items-center justify-between gap-6 sm:flex-row"><p class="font-heading text-lg font-semibold text-white">Urlaub mit Hund 🐾</p><!-- Rechtlich verpflichtende Links (Impressum & Datenschutz) --><ul class="flex gap-6 text-sm"><li><a href="/impressum" class="hover:text-white">Impressum</a></li><li><a href="/datenschutz" class="hover:text-white">Datenschutz</a></li></ul></div><p class="mt-6 text-center text-xs text-brand-300 sm:text-left">&copy; ${currentYear} Urlaub mit Hund. Alle Rechte vorbehalten.</p></div></footer><!--
      Anonymer Besucherzähler: sendet einen "Fire-and-forget"-Request an
      /api/track-visit, sobald die Seite im Browser geladen wurde. Läuft
      auch auf statisch vorgerenderten Seiten, da der Aufruf clientseitig
      erfolgt (unabhängig vom Astro-Prerendering). Es werden keine
      personenbezogenen Daten übertragen oder gespeichert.
    -->${renderScript($$result, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/layouts/Layout.astro", void 0);
//#endregion
export { renderScript as n, $$Layout as t };
