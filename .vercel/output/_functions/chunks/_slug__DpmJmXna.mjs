import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { g as addAttribute, i as renderComponent, m as maybeRenderHead, u as renderTemplate, w as createAstro } from "./server_BPWtsa9H.mjs";
import { t as createComponent } from "./compiler_W8LXiscp.mjs";
import { n as renderScript, t as $$Layout } from "./Layout_CfmIkTY0.mjs";
import { n as getEntry } from "./_astro_content_Ca7uvXFJ.mjs";
//#region src/pages/blog/edit/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://www.urlaub-mit-hund-blog.example");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	if (!Astro.locals.isAdmin) return Astro.redirect("/admin/login");
	const { slug } = Astro.params;
	const post = slug ? await getEntry("blog", slug) : void 0;
	if (!post) return new Response("Artikel nicht gefunden.", { status: 404 });
	const dateValue = post.data.date.toISOString().slice(0, 10);
	const tagsValue = post.data.tags.join(", ");
	const bodyValue = post.body ?? "";
	const errorParam = Astro.url.searchParams.get("error");
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": `Bearbeiten: ${post.data.title}`,
		"description": "Blogartikel bearbeiten."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6"><h1 class="font-heading text-4xl font-bold text-brand-900">Artikel bearbeiten</h1><p class="mt-2 text-brand-700">Änderungen werden direkt in <code>src/content/blog/${slug}.md</code> gespeichert.</p>${errorParam === "missing_fields" && renderTemplate`<p class="mt-4 rounded-lg bg-terracotta-500/10 px-4 py-3 text-sm font-medium text-terracotta-600">⚠️ Bitte alle Pflichtfelder (Titel, Beschreibung, Datum, Titelbild) ausfüllen.</p>`}<form method="POST" action="/api/admin/posts/save" class="mt-8 space-y-6"><input type="hidden" name="slug"${addAttribute(slug, "value")}><!-- ================= Grunddaten ================= --><div class="space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm"><h2 class="font-heading text-lg font-bold text-brand-900">Grunddaten</h2><label class="block text-sm text-brand-800">Titel *<input name="title" type="text" required${addAttribute(post.data.title, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><label class="block text-sm text-brand-800">Beschreibung *<textarea name="description" required rows="2" class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2">${post.data.description}</textarea></label><div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><label class="block text-sm text-brand-800">Datum<input name="date" type="date"${addAttribute(dateValue, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><label class="block text-sm text-brand-800">Tags (kommagetrennt)<input name="tags" type="text"${addAttribute(tagsValue, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label></div><label class="block text-sm text-brand-800">Titelbild (Pfad oder URL) *<input name="heroImage" type="text" required${addAttribute(post.data.heroImage, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><img${addAttribute(post.data.heroImage, "src")} alt="Vorschau Titelbild" class="h-40 w-full rounded-lg object-cover"><label class="block text-sm text-brand-800">Inhalt (Markdown)<textarea name="content" rows="12" class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 font-mono text-sm">${bodyValue}</textarea></label></div><!-- ================= Affiliate-Produkte ================= --><div class="space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm"><div class="flex items-center justify-between"><h2 class="font-heading text-lg font-bold text-brand-900">Affiliate-Produkte</h2><button type="button" id="add-product" class="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-200">+ Produkt hinzufügen</button></div><p class="text-xs text-brand-500">Jedes hier eingetragene Produkt wird auf der Artikelseite automatisch mit gut sichtbarer "Werbung"-Kennzeichnung angezeigt.</p><div id="products" class="space-y-4">${post.data.affiliateProducts.map((product) => renderTemplate`<div class="product-row grid grid-cols-1 gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 sm:grid-cols-2"><div class="sm:col-span-2 flex items-center justify-between"><p class="text-sm font-semibold text-brand-700">Produkt</p><button type="button" class="remove-product text-xs font-semibold text-terracotta-600 hover:underline">Entfernen</button></div><label class="text-sm text-brand-800">Name<input name="product-name" type="text"${addAttribute(product.name, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><label class="text-sm text-brand-800">Preis<input name="product-price" type="text"${addAttribute(product.price, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><label class="text-sm text-brand-800">Affiliate-Link (URL)<input name="product-url" type="url"${addAttribute(product.url, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><label class="text-sm text-brand-800">Produktbild (Pfad oder URL)<input name="product-image" type="text"${addAttribute(product.image, "value")} class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label></div>`)}</div></div><div class="flex flex-wrap gap-3"><button type="submit" class="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg hover:bg-brand-600">Änderungen speichern</button><a href="/admin" class="rounded-full bg-brand-100 px-6 py-3 font-semibold text-brand-700 hover:bg-brand-200">Abbrechen</a></div></form></div>` })}${renderScript($$result, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/blog/edit/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/blog/edit/[slug].astro", void 0);
var $$file = "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/blog/edit/[slug].astro";
var $$url = "/blog/edit/[slug]";
//#endregion
//#region \0virtual:astro:page:src/pages/blog/edit/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
