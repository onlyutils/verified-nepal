// Cloudflare Pages Function for /flood-impact: static share card, no per-request data.
import { floodImpactStrings } from "../src/i18n/flood-impact";
import { STATIC_PAGE_META } from "../src/lib/og-meta";
import { appendContent, applyMeta, canonicalOrigin, withOrigin } from "./_shared/meta";

type Ctx = { request: Request; next: () => Promise<Response> };

export const onRequestGet = async ({ request, next }: Ctx): Promise<Response> => {
  const page = await next();
  if (!page.headers.get("content-type")?.includes("text/html")) return page;
  const url = new URL(request.url);
  const t = floodImpactStrings.en;
  const result = appendContent(page, [
    {
      title: t.eyebrow,
      body: [
        t.lead,
        `${t.factDateLabel}: ${t.factDate}`,
        `${t.factSourceLabel}: ${t.factSource}`,
        `${t.factReachLabel}: ${t.factReach}`,
        t.imageryCredit,
      ],
    },
  ]);
  return applyMeta(result, withOrigin(STATIC_PAGE_META.floodImpact, url.origin), `${canonicalOrigin(url.hostname)}/flood-impact`);
};
