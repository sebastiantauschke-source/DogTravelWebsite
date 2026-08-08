import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as isValidSlug, t as deletePost } from "./posts_DrGb3eZf.mjs";
//#region src/pages/api/admin/posts/delete.ts
var delete_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	if (!context.locals.isAdmin) return new Response("Nicht autorisiert.", { status: 403 });
	const formData = await context.request.formData();
	const slug = String(formData.get("slug") ?? "");
	if (!isValidSlug(slug)) return context.redirect("/admin?error=invalid_slug");
	const success = deletePost(slug);
	return context.redirect(success ? "/admin?deleted=1" : "/admin?error=post_not_found");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/admin/posts/delete@_@ts
var page = () => delete_exports;
//#endregion
export { page };
