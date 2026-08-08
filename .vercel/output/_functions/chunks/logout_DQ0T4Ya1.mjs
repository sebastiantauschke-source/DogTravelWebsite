import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as SESSION_COOKIE_NAME } from "./auth_iVY0eWoY.mjs";
//#region src/pages/api/admin/logout.ts
var logout_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	context.cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
	return context.redirect("/");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/admin/logout@_@ts
var page = () => logout_exports;
//#endregion
export { page };
