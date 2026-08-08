import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { g as addAttribute, i as renderComponent, m as maybeRenderHead, u as renderTemplate, w as createAstro } from "./server_BPWtsa9H.mjs";
import { t as createComponent } from "./compiler_W8LXiscp.mjs";
import { t as $$Layout } from "./Layout_CfmIkTY0.mjs";
import { t as getCollection } from "./_astro_content_D8uFpVJb.mjs";
import { t as getVisitStats } from "./visits_BfM0e6b9.mjs";
//#region src/pages/admin/index.astro
var admin_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://www.urlaub-mit-hund-blog.example");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const { total, byDate } = getVisitStats();
	const posts = (await getCollection("blog")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
	const updated = Astro.url.searchParams.get("updated");
	const deleted = Astro.url.searchParams.get("deleted");
	const error = Astro.url.searchParams.get("error");
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Admin-Dashboard",
		"description": "Admin-Bereich von Urlaub mit Hund."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6"><div class="flex flex-wrap items-center justify-between gap-4"><h1 class="font-heading text-4xl font-bold text-brand-900">Admin-Dashboard</h1><form method="POST" action="/api/admin/logout"><button type="submit" class="rounded-full bg-brand-100 px-5 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-200">Abmelden</button></form></div>${updated && renderTemplate`<p class="mt-4 rounded-lg bg-green-500/10 px-4 py-3 text-sm font-medium text-green-700">✅ Artikel wurde gespeichert.</p>`}${deleted && renderTemplate`<p class="mt-4 rounded-lg bg-green-500/10 px-4 py-3 text-sm font-medium text-green-700">✅ Artikel wurde gelöscht.</p>`}${error && renderTemplate`<p class="mt-4 rounded-lg bg-terracotta-500/10 px-4 py-3 text-sm font-medium text-terracotta-600">⚠️ Etwas ist schiefgelaufen (${error}). Bitte erneut versuchen.</p>`}<a href="/blog/builder" class="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 font-semibold text-white shadow-lg hover:bg-brand-600"><span aria-hidden="true">+</span> Neuen Artikel erstellen</a><!-- ================= Artikel verwalten ================= --><section class="mt-10 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm"><h2 class="font-heading text-lg font-bold text-brand-900">Artikel verwalten</h2><p class="mt-1 text-sm text-brand-600">Bestehende Artikel direkt bearbeiten oder löschen. Änderungen werden im laufenden Dev-Server sofort übernommen; in einer bereits gebauten Produktionsversion erst nach einem erneuten Build.</p>${posts.length > 0 ? renderTemplate`<ul class="mt-4 divide-y divide-brand-50">${posts.map((post) => renderTemplate`<li class="flex flex-wrap items-center justify-between gap-3 py-3"><div><p class="font-semibold text-brand-900">${post.data.title}</p><p class="text-xs text-brand-500">${post.data.date.toLocaleDateString("de-DE", {
		day: "2-digit",
		month: "long",
		year: "numeric"
	})}</p></div><div class="flex items-center gap-2"><a${addAttribute(`/blog/edit/${post.id}`, "href")} class="rounded-full bg-brand-100 px-4 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-200">Bearbeiten</a><form method="POST" action="/api/admin/posts/delete" onsubmit="return confirm('Diesen Artikel wirklich unwiderruflich löschen?');"><input type="hidden" name="slug"${addAttribute(post.id, "value")}><button type="submit" class="rounded-full bg-terracotta-500/10 px-4 py-2 text-xs font-semibold text-terracotta-600 hover:bg-terracotta-500/20">Löschen</button></form></div></li>`)}</ul>` : renderTemplate`<p class="mt-4 text-sm text-brand-500">Noch keine Artikel vorhanden.</p>`}</section><!-- ================= Besucherzähler ================= --><section class="mt-10 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm"><h2 class="font-heading text-lg font-bold text-brand-900">Besucherzähler</h2><p class="mt-1 text-sm text-brand-600">Anonyme Zählung (kein Tracking personenbezogener Daten), max. 1x pro Besucher und Tag.</p><p class="mt-4 text-4xl font-bold text-brand-900">${total}</p><p class="text-sm text-brand-500">Besuche insgesamt</p>${byDate.length > 0 ? renderTemplate`<table class="mt-6 w-full text-left text-sm"><thead><tr class="border-b border-brand-100 text-brand-500"><th class="py-2 font-semibold">Datum</th><th class="py-2 font-semibold">Besuche</th></tr></thead><tbody>${byDate.map((entry) => renderTemplate`<tr class="border-b border-brand-50"><td class="py-2 text-brand-800">${(() => {
		const [year, month, day] = entry.date.split("-").map(Number);
		return new Date(year, month - 1, day).toLocaleDateString("de-DE", {
			day: "2-digit",
			month: "long",
			year: "numeric"
		});
	})()}</td><td class="py-2 text-brand-800">${entry.count}</td></tr>`)}</tbody></table>` : renderTemplate`<p class="mt-4 text-sm text-brand-500">Noch keine Besuche erfasst.</p>`}</section></div>` })}`;
}, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/admin/index.astro", void 0);
var $$file = "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/admin/index.astro";
var $$url = "/admin";
//#endregion
//#region \0virtual:astro:page:src/pages/admin/index@_@astro
var page = () => admin_exports;
//#endregion
export { page };
