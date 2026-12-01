# SEO, AEO and GEO audit: verifiednepal.com (2026-12-01)

Method: live crawl of every sitemap URL, requests with crawler user-agent strings
from one machine, and a code read. No Search Console, Bing or Cloudflare dashboard
access, so **current index counts and rankings are unknown**. Follows
`SEO-ACTION-PLAN.md` (2026-10-13).

No on-site change can guarantee a top position. The code fixes make pages
readable and distinct. Ranking also needs indexing, content and inbound links.

## Healthy now

HTTPS and `www` return 301s to the apex; static routes in the sitemap have their
own title, description and canonical; a missing article returns 404; the dev host
is `noindex`. `/search` and unknown URLs still return 200 with the home
canonical (unknown URLs get `noindex` from JavaScript only).

## Open findings, by priority

### 1. PerplexityBot is blocked at the edge (GEO, owner)

| User agent | Result | Matches `robots.txt`? |
|---|---|---|
| PerplexityBot | **403** "Your request was blocked." | **No.** It is not disallowed |
| GPTBot, ClaudeBot, CCBot | 403 (CCBot and short UAs tested on `/`) | Yes, disallowed as training crawlers |
| OAI-SearchBot, Claude-SearchBot, Googlebot, bingbot | 200 | |
| Perplexity-User, Claude-User, DuckAssistBot, Applebot | 200 | |

PerplexityBot builds Perplexity's search index. The block is probably
Cloudflare's AI-bot setting (it is not in the infra repo's Terraform). In the
dashboard, check Security events for this user agent and allow it. These were
spoofed-UA tests, so confirm there with real traffic.

The Cloudflare-managed `robots.txt` also disallows `Google-Extended`. That does
not affect Google Search or AI Overviews; it does opt out of Gemini training and
grounding. Keeping or dropping the training blocks is a policy choice.

### 2. Google probably sees the Nepali version (SEO, decision needed)

`src/App.tsx` defaults to `ne` when nothing is stored, and overwrites
`document.title` from the UI strings. A rendering crawler has nothing stored, so
it likely indexes Nepali headings and titles, while raw HTML and descriptions are
English. The new English titles reach non-JS crawlers and link previews, but
Google may use the rendered Nepali title. There is no `hreflang`.

Recommended: separate URLs per language (`/` and `/en/`, or the reverse), each
self-canonical with `hreflang`, language taken from the URL. This changes routing
and sitemap, so plan it separately.

### 3. Listing pages are empty (SEO/AEO, content)

On production, `/dispatches`, `/projects`, `/centers` and `/incidents` all return
`{"items":[]}`. So `/articles`, `/projects`, `/drop-centers` and `/incidents`
have nothing to rank, and the sitemap has no item URLs. Publish real items.

### 4. No evidence of authority (SEO/GEO, owner)

A web search (US-only tool, not Google itself) for the domain and for
"verifiedNepal disaster relief" returned no result from this site. On 10-13,
Google had indexed 1 page.

- Search Console: confirm the sitemap is submitted, check the indexed count,
  request indexing for `/`, `/missing`, `/flood-impact`, `/get-help`.
- Bing Webmaster Tools: same. Several AI assistants draw on Bing's index.
- Get links from partner organisations, the GitHub repo and org pages, LinkedIn,
  and journalists. Use "Verified Nepal" and the domain in the text.
- Do not expect to beat Al Jazeera, AP or Copernicus on "Trishuli flood
  satellite images". Aim for the brand name, Nepali-language queries and
  specific tasks (missing relative, helplines). The flood was on 2026-08-26, so
  demand for flood queries has likely fallen.

### 5. news.verifiednepal.com (separate repo)

Raw HTML has no description, canonical, Open Graph tags or text; the title is
"VerifiedNepal Local updates"; the sitemap lists 2 URLs; `/llms.txt` returns the
app shell.

### 6. Smaller items

- Entry script is 262 KB gzipped. Core Web Vitals not measured.
- `/info`, `/how-to` and other static routes now have a unique `h1` and summary,
  but their full text still needs JavaScript. Extend `appendContent` to them next.
- FAQ markup is not recommended: Google limits FAQ rich results. Clear headings
  with direct answers matter more.

## Fixed on `feat/seo-aeo-geo` (not deployed)

| Fix | Effect |
|---|---|
| Per-route `h1` and summary in raw HTML | Before, every page had the same body and no `h1` |
| `/missing` and `/flood-impact` serve their English answer text and helplines in raw HTML, from the same strings the page shows | Non-JS AI crawlers can quote them |
| Titles name Nepal and the task | See caveat in finding 2 |
| Home JSON-LD: `alternateName` "Verified Nepal", description, area served, publisher | Helps the two-word brand query |
| Sitemap drops `/local-updates` (it 301s to another host) | |
| `llms.txt` lists the missing pages and no longer says "runs no analytics" | Now agrees with the privacy page |

After deploy, check:

```sh
curl -s https://verifiednepal.com/missing | grep -c '<h2>'   # 9
curl -s https://verifiednepal.com/sitemap.xml | grep -c local-updates   # 0
curl -s -o /dev/null -w '%{http_code}\n' -A PerplexityBot/1.0 https://verifiednepal.com/   # 200 once finding 1 is fixed
```
