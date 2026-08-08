import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region src/lib/posts.ts
var __dirname = dirname(fileURLToPath(import.meta.url));
var BLOG_DIR = resolve(__dirname, "..", "content", "blog");
var SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** Prüft, ob ein Slug dem erlaubten Muster entspricht (Schutz vor Path Traversal). */
function isValidSlug(slug) {
	return SLUG_PATTERN.test(slug);
}
/**
* Liefert den absoluten Dateipfad zu einem Artikel-Slug, aber NUR wenn der
* Slug gültig ist. Gibt sonst `null` zurück, statt einen unsicheren Pfad zu
* bauen, der außerhalb von src/content/blog/ liegen könnte.
*/
function getPostFilePath(slug) {
	if (!isValidSlug(slug)) return null;
	return resolve(BLOG_DIR, `${slug}.md`);
}
/** Escaped doppelte Anführungszeichen, damit YAML-Strings gültig bleiben. */
function escapeYaml(value) {
	return value.replace(/"/g, "\\\"");
}
/**
* Erkennt versehentlich eingegebene Windows-Dateipfade (z. B. "C:\Users\...\public\pictures\bild.jpg")
* und wandelt sie in web-relative Pfade um (gleiche Logik wie im
* Artikel-Builder, siehe src/pages/blog/builder.astro). Verhindert kaputtes
* YAML durch Backslashes, die als Escape-Zeichen interpretiert würden.
*/
function normalizeImagePath(value) {
	const trimmed = value.trim();
	if (!/^[a-zA-Z]:\\/.test(trimmed) && !trimmed.includes("\\")) return trimmed;
	const normalized = trimmed.replace(/\\/g, "/");
	const publicIndex = normalized.toLowerCase().lastIndexOf("public/");
	return `/${(publicIndex !== -1 ? normalized.slice(publicIndex + 7) : normalized.split("/").pop() ?? normalized).replace(/^\/+/, "")}`;
}
/** Baut den vollständigen Markdown-Inhalt (Frontmatter + Text) aus Formularfeldern. */
function buildMarkdown(fields) {
	const lines = ["---"];
	lines.push(`title: "${escapeYaml(fields.title)}"`);
	lines.push(`description: "${escapeYaml(fields.description)}"`);
	lines.push(`date: ${fields.date}`);
	lines.push(`heroImage: "${escapeYaml(normalizeImagePath(fields.heroImage))}"`);
	lines.push(fields.tags.length ? `tags: [${fields.tags.map((tag) => `"${escapeYaml(tag)}"`).join(", ")}]` : "tags: []");
	const products = fields.affiliateProducts.filter((product) => product.name && product.url);
	if (products.length) {
		lines.push("affiliateProducts:");
		products.forEach((product) => {
			lines.push(`  - name: "${escapeYaml(product.name)}"`);
			lines.push(`    url: "${escapeYaml(product.url)}"`);
			lines.push(`    price: "${escapeYaml(product.price)}"`);
			lines.push(`    image: "${escapeYaml(normalizeImagePath(product.image))}"`);
		});
	} else lines.push("affiliateProducts: []");
	lines.push("---");
	return `${lines.join("\n")}\n\n${fields.content.trim()}\n`;
}
/**
* Überschreibt einen bestehenden Artikel mit neuen Daten. Der Slug (und damit
* die URL des Artikels) bleibt dabei unverändert.
* Gibt `false` zurück, wenn der Slug ungültig ist oder die Datei nicht existiert.
*/
function updatePost(slug, fields) {
	const filePath = getPostFilePath(slug);
	if (!filePath || !existsSync(filePath)) return false;
	writeFileSync(filePath, buildMarkdown(fields), "utf-8");
	return true;
}
/**
* Löscht einen Artikel unwiderruflich.
* Gibt `false` zurück, wenn der Slug ungültig ist oder die Datei nicht existiert.
*/
function deletePost(slug) {
	const filePath = getPostFilePath(slug);
	if (!filePath || !existsSync(filePath)) return false;
	unlinkSync(filePath);
	return true;
}
//#endregion
export { isValidSlug as n, updatePost as r, deletePost as t };
