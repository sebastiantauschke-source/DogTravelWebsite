import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { g as addAttribute, i as renderComponent, m as maybeRenderHead, u as renderTemplate, w as createAstro } from "./server_BPWtsa9H.mjs";
import { t as createComponent } from "./compiler_W8LXiscp.mjs";
import { t as $$Layout } from "./Layout_CfmIkTY0.mjs";
import { t as getCollection } from "./_astro_content_Ca7uvXFJ.mjs";
//#region src/pages/blog/index.astro
var blog_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://www.urlaub-mit-hund-blog.example");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const posts = (await getCollection("blog")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
	const { isAdmin } = Astro.locals;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Blog",
		"description": "Alle Reisetipps für Urlaub mit Hund."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6"><div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"><div><h1 class="font-heading text-4xl font-bold text-brand-900">Unsere Reisetipps</h1><p class="mt-2 max-w-2xl text-brand-700">Alle Artikel rund um Urlaub mit Hund — von Reisezielen bis zur passenden Ausrüstung.</p></div>${isAdmin && renderTemplate`<a href="/blog/builder" class="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-500 px-5 py-3 font-semibold text-white shadow-lg hover:bg-brand-600"><span aria-hidden="true">+</span> Neuen Artikel erstellen</a>`}</div><div class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">${posts.map((post) => renderTemplate`<a${addAttribute(`/blog/${post.id}`, "href")} class="photo-frame group block overflow-hidden bg-white"><img${addAttribute(post.data.heroImage, "src")}${addAttribute(post.data.title, "alt")} loading="lazy" class="h-52 w-full object-cover transition group-hover:scale-105"><div class="p-5"><p class="text-xs font-semibold text-brand-500">${post.data.date.toLocaleDateString("de-DE", {
		day: "2-digit",
		month: "long",
		year: "numeric"
	})}</p><h2 class="mt-1 font-heading text-lg font-bold text-brand-900">${post.data.title}</h2><p class="mt-2 text-sm text-brand-700">${post.data.description}</p></div></a>`)}</div></div>` })}`;
}, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/blog/index.astro", void 0);
var $$file = "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/blog/index.astro";
var $$url = "/blog";
//#endregion
//#region \0virtual:astro:page:src/pages/blog/index@_@astro
var page = () => blog_exports;
//#endregion
export { page };
