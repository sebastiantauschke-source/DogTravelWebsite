import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as incrementTodayVisit } from "./visits_BfM0e6b9.mjs";
//#region src/pages/api/track-visit.ts
var track_visit_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var VISIT_COOKIE_NAME = "visit_counted_on";
var POST = async (context) => {
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	if (!(context.cookies.get(VISIT_COOKIE_NAME)?.value === today)) {
		incrementTodayVisit();
		context.cookies.set(VISIT_COOKIE_NAME, today, {
			httpOnly: true,
			secure: true,
			sameSite: "lax",
			path: "/",
			maxAge: 86400
		});
	}
	return new Response(null, { status: 204 });
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/track-visit@_@ts
var page = () => track_visit_exports;
//#endregion
export { page };
