// ============================================================================
// src/pages/api/admin/posts/save.ts — Artikel speichern (POST)
// ----------------------------------------------------------------------------
// Nimmt die Felder des Bearbeiten-Formulars (src/pages/blog/edit/[slug].astro)
// entgegen und überschreibt die entsprechende Markdown-Datei unter
// src/content/blog/. Erstellt KEINE neuen Dateien (dafür gibt es weiterhin
// den Artikel-Builder unter /blog/builder) — nur bestehende Artikel mit
// gültigem, bereits existierendem Slug werden aktualisiert.
//
// Sicherheit:
// - Admin-Check zusätzlich zur Middleware (defense in depth), da API-Routen
//   theoretisch auch direkt ohne Seitenaufruf angesprochen werden könnten.
// - Slug wird in src/lib/posts.ts streng validiert (Schutz vor Path Traversal).
// - CSRF-Schutz über SameSite=Lax-Cookie (siehe src/lib/auth.ts), wie bei
//   Login/Logout.
// ============================================================================
import type { APIRoute } from 'astro';
import { isValidSlug, updatePost } from '../../../../lib/posts';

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

  const title = String(formData.get('title') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const date = String(formData.get('date') ?? '').trim();
  const heroImage = String(formData.get('heroImage') ?? '').trim();
  const content = String(formData.get('content') ?? '');
  const tags = String(formData.get('tags') ?? '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  const productNames = formData.getAll('product-name').map(String);
  const productUrls = formData.getAll('product-url').map(String);
  const productPrices = formData.getAll('product-price').map(String);
  const productImages = formData.getAll('product-image').map(String);

  const affiliateProducts = productNames.map((name, index) => ({
    name: name.trim(),
    url: (productUrls[index] ?? '').trim(),
    price: (productPrices[index] ?? '').trim(),
    image: (productImages[index] ?? '').trim(),
  }));

  if (!title || !description || !date || !heroImage) {
    return context.redirect(`/blog/edit/${slug}?error=missing_fields`);
  }

  const success = updatePost(slug, {
    title,
    description,
    date,
    tags,
    heroImage,
    content,
    affiliateProducts,
  });

  if (!success) {
    return context.redirect('/admin?error=post_not_found');
  }

  return context.redirect('/admin?updated=1');
};
