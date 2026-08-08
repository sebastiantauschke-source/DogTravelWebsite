import { A as defineMiddleware, g as sequence } from "./chunks/render_DHcn_BuY.mjs";
import { c as verifySessionToken, n as SESSION_COOKIE_NAME } from "./chunks/auth_iVY0eWoY.mjs";
//#region src/middleware.ts
var PROTECTED_PATHS = [
	"/blog/builder",
	"/blog/edit",
	"/admin",
	"/api/admin/posts"
];
var PUBLIC_ADMIN_PATHS = ["/admin/login"];
var onRequest$1 = defineMiddleware((context, next) => {
	const sessionCookie = context.cookies.get(SESSION_COOKIE_NAME)?.value;
	const isAdmin = verifySessionToken(sessionCookie);
	context.locals.isAdmin = isAdmin;
	const { pathname } = context.url;
	if (!PUBLIC_ADMIN_PATHS.some((path) => pathname.startsWith(path)) && PROTECTED_PATHS.some((path) => pathname.startsWith(path)) && !isAdmin) return context.redirect("/admin/login");
	return next();
});
//#endregion
//#region \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
//#endregion
export { onRequest };
