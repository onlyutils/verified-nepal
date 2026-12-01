// Cloudflare Pages Function for /missing: static share card, no per-request data.
import { missingGuideCopy } from "../src/i18n/missing-guide";
import { helplines } from "../src/lib/helplines";
import { STATIC_PAGE_META } from "../src/lib/og-meta";
import { appendContent, applyMeta, canonicalOrigin, withOrigin } from "./_shared/meta";

type Ctx = { request: Request; next: () => Promise<Response> };

export const onRequestGet = async ({ request, next }: Ctx): Promise<Response> => {
  const page = await next();
  if (!page.headers.get("content-type")?.includes("text/html")) return page;
  const url = new URL(request.url);
  const { intro, steps, hotlines } = missingGuideCopy.en;
  const result = appendContent(page, [
    { title: "What to do first", body: [intro] },
    ...steps,
    { title: hotlines, body: helplines.map((h) => `${h.labelEn}: ${h.number}`) },
  ]);
  return applyMeta(result, withOrigin(STATIC_PAGE_META.missing, url.origin), `${canonicalOrigin(url.hostname)}/missing`);
};
