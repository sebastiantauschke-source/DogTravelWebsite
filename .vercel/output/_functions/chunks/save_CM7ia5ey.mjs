import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as isValidSlug, r as updatePost } from "./posts_DrGb3eZf.mjs";
//#region src/pages/api/admin/posts/save.ts
var save_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async (context) => {
	if (!context.locals.isAdmin) return new Response("Nicht autorisiert.", { status: 403 });
	const formData = await context.request.formData();
	const slug = String(formData.get("slug") ?? "");
	if (!isValidSlug(slug)) return context.redirect("/admin?error=invalid_slug");
	const title = String(formData.get("title") ?? "").trim();
	const description = String(formData.get("description") ?? "").trim();
	const date = String(formData.get("date") ?? "").trim();
	const heroImage = String(formData.get("heroImage") ?? "").trim();
	const content = String(formData.get("content") ?? "");
	const tags = String(formData.get("tags") ?? "").split(",").map((tag) => tag.trim()).filter(Boolean);
	const productNames = formData.getAll("product-name").map(String);
	const productUrls = formData.getAll("product-url").map(String);
	const productPrices = formData.getAll("product-price").map(String);
	const productImages = formData.getAll("product-image").map(String);
	const affiliateProducts = productNames.map((name, index) => ({
		name: name.trim(),
		url: (productUrls[index] ?? "").trim(),
		price: (productPrices[index] ?? "").trim(),
		image: (productImages[index] ?? "").trim()
	}));
	if (!title || !description || !date || !heroImage) return context.redirect(`/blog/edit/${slug}?error=missing_fields`);
	if (!updatePost(slug, {
		title,
		description,
		date,
		tags,
		heroImage,
		content,
		affiliateProducts
	})) return context.redirect("/admin?error=post_not_found");
	return context.redirect("/admin?updated=1");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/admin/posts/save@_@ts
var page = () => save_exports;
//#endregion
export { page };
