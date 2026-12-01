// Shared by every Pages Function that rewrites index.html's share metadata.
// Underscore-prefixed folder: Cloudflare Pages excludes it from routing, so this
// is import-only, never a route of its own.
import type { ShareMeta } from "../../src/lib/og-meta";

const PROD_HOSTS = new Set(["verifiednepal.com", "www.verifiednepal.com"]);

export function isProdHost(hostname: string): boolean {
  return PROD_HOSTS.has(hostname);
}

export function apiBase(hostname: string): string {
  return isProdHost(hostname) ? "https://api.prod.verifiednepal.com" : "https://api.dev.verifiednepal.com";
}

/**
 * Canonical/og:url/sitemap links must always point at the production domain,
 * including www, so both production hosts consolidate on the apex even when
 * the page is served from dev or a preview host — otherwise every
 * non-prod deploy publishes itself as a legitimate, self-canonical duplicate
 * of the real site, which is exactly the kind of thing that gets a brand-name
 * query split across two indexed domains instead of ranking one clearly.
 */
export function canonicalOrigin(hostname: string): string {
  return "https://verifiednepal.com";
}

/** Resolves a site-relative image path (e.g. "/brand/og-poster.png") to an absolute URL. */
export function withOrigin(meta: ShareMeta, origin: string): ShareMeta {
  return meta.image && meta.image.startsWith("/") ? { ...meta, image: `${origin}${meta.image}` } : meta;
}

export function applyMeta(page: Response, meta: ShareMeta, canonical: string, type: "website" | "article" = "website"): Response {
  const set = (attr: string, value: string) => ({ element: (e: Element) => e.setAttribute(attr, value) });
  const rewriter = new HTMLRewriter()
    .on("title", { element: (e: Element) => e.setInnerContent(meta.title) })
    .on('meta[property="og:title"], meta[name="twitter:title"]', set("content", meta.title))
    .on('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', set("content", meta.description))
    .on("#root > h1", { element: (e: Element) => e.setInnerContent(meta.title.replace(/ · verifiedNepal$/, "")) })
    .on("#seo-summary", { element: (e: Element) => e.setInnerContent(meta.description) })
    .on('meta[property="og:url"]', set("content", canonical))
    .on('meta[property="og:type"]', set("content", type))
    .on('link[rel="canonical"]', set("href", canonical));
  if (meta.image) {
    rewriter
      .on('meta[property="og:image"]', set("content", meta.image))
      .on('meta[property="og:image:alt"]', set("content", meta.imageAlt || meta.title))
      .on('meta[name="twitter:image"]', set("content", meta.image))
      .on('meta[name="twitter:card"]', set("content", "summary_large_image"))
      .on('meta[property="og:image:width"], meta[property="og:image:height"]', { element: (e: Element) => e.remove() });
  }
  return rewriter.transform(page);
}

export function appendJsonLd(page: Response, data: Record<string, unknown>): Response {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return new HTMLRewriter()
    .on("head", { element: (e: Element) => e.append(`<script type="application/ld+json">${json}</script>`, { html: true }) })
    .transform(page);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/**
 * Answer text for crawlers that don't run JS (most AI search bots). React
 * replaces it on mount, so only pass copy the rendered page also shows.
 */
export function appendContent(page: Response, sections: Array<{ title: string; body: string[] }>): Response {
  const html = sections
    .map((s) => `<h2>${esc(s.title)}</h2>${s.body.map((p) => `<p>${esc(p)}</p>`).join("")}`)
    .join("");
  return new HTMLRewriter()
    .on("#seo-summary", { element: (e: Element) => e.after(html, { html: true }) })
    .transform(page);
}
