import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { i as renderComponent, m as maybeRenderHead, u as renderTemplate, w as createAstro } from "./server_BPWtsa9H.mjs";
import { t as createComponent } from "./compiler_W8LXiscp.mjs";
import { t as $$Layout } from "./Layout_CfmIkTY0.mjs";
//#region src/pages/admin/login.astro
var login_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Login,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://www.urlaub-mit-hund-blog.example");
var $$Login = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Login;
	if (Astro.locals.isAdmin) return Astro.redirect("/admin");
	const error = Astro.url.searchParams.get("error");
	const errorMessage = error ? {
		invalid: "Benutzername oder Passwort ist falsch.",
		rate_limited: "Zu viele Fehlversuche. Bitte warte 15 Minuten und versuche es erneut.",
		not_configured: "Admin-Zugangsdaten sind noch nicht eingerichtet. Führe \"node scripts/create-admin-credentials.mjs <benutzer> <passwort>\" aus."
	}[error] ?? "Anmeldung fehlgeschlagen." : null;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Admin-Login",
		"description": "Login für den Administrationsbereich."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6"><h1 class="font-heading text-3xl font-bold text-brand-900">Admin-Login</h1><p class="mt-2 text-sm text-brand-700">Nur für den Betreiber dieser Seite. Es gibt keine Registrierung.</p>${errorMessage && renderTemplate`<p class="mt-4 rounded-lg bg-terracotta-500/10 px-4 py-3 text-sm font-medium text-terracotta-600">${errorMessage}</p>`}<form method="POST" action="/api/admin/login" class="mt-6 space-y-4"><label class="block text-sm text-brand-800">Benutzername<input type="text" name="username" required autocomplete="username" class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><label class="block text-sm text-brand-800">Passwort<input type="password" name="password" required autocomplete="current-password" class="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2"></label><button type="submit" class="w-full rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg hover:bg-brand-600">Anmelden</button></form></div>` })}`;
}, "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/admin/login.astro", void 0);
var $$file = "C:/Users/sebas/Desktop/Webseite Dog Travel/src/pages/admin/login.astro";
var $$url = "/admin/login";
//#endregion
//#region \0virtual:astro:page:src/pages/admin/login@_@astro
var page = () => login_exports;
//#endregion
export { page };
