// ============================================================================
// src/pages/api/admin/posts/delete.ts — Artikel löschen (POST)
// ----------------------------------------------------------------------------
// Löscht die Markdown-Datei eines Artikels unwiderruflich aus
// src/content/blog/. Wird vom "Löschen"-Formular im Admin-Dashboard
// (src/pages/admin/index.astro) aufgerufen.
//
// Sicherheit: siehe src/pages/api/admin/posts/save.ts (Admin-Check,
// Slug-Validierung, SameSite=Lax-CSRF-Schutz).
// ============================================================================
import type { APIRoute } from 'astro';
import { isValidSlug, deletePost } from '../../../../lib/posts';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  if (!context.locals.isAdmin) {
    return new Response('Nicht autorisiert.', { status: 403 });
  }

  const formData = await context.request.formData();
  const slug = String(formData.get('slug') ?? '');

  if (!isValidSlug(slug)) {
    return context.redirect('/admin?error=invalid_slug');
  }

  const success = deletePost(slug);

  return context.redirect(success ? '/admin?deleted=1' : '/admin?error=post_not_found');
};
