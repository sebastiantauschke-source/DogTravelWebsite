import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { a as isRateLimited, i as createSessionToken, n as SESSION_COOKIE_NAME, o as registerFailedLoginAttempt, r as clearLoginAttempts, s as verifyAdminCredentials, t as SESSION_COOKIE_MAX_AGE } from "./auth_DXatVLtu.mjs";
//#region src/pages/api/admin/login.ts
var login_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	const clientIp = context.clientAddress ?? "unknown";
	if (isRateLimited(clientIp)) return context.redirect("/admin/login?error=rate_limited");
	const formData = await context.request.formData();
	const username = String(formData.get("username") ?? "");
	const password = String(formData.get("password") ?? "");
	let isValid = false;
	try {
		isValid = verifyAdminCredentials(username, password);
	} catch {
		return context.redirect("/admin/login?error=not_configured");
	}
	if (!isValid) {
		registerFailedLoginAttempt(clientIp);
		return context.redirect("/admin/login?error=invalid");
	}
	clearLoginAttempts(clientIp);
	context.cookies.set(SESSION_COOKIE_NAME, createSessionToken(), {
		httpOnly: true,
		secure: true,
		sameSite: "lax",
		path: "/",
		maxAge: SESSION_COOKIE_MAX_AGE
	});
	return context.redirect("/admin");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/admin/login@_@ts
var page = () => login_exports;
//#endregion
export { page };
