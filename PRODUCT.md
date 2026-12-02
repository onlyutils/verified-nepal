# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

In priority order (from `docs/DESIGN-BRIEF.md`, confirmed by the owner on 2026-12-01 for the home page):

1. **Affected people and their relatives.** Stressed, sometimes searching for a missing family member. Mostly reading Nepali, on a low-end Android phone with a slow or broken connection, often one-handed. They need to call a hotline, search a name, ask for help, or learn what to do next.
2. **Ward registrars.** Community volunteers who register many neighbours from one phone.
3. **Helpers and donors**, in Nepal and in the diaspora. They want to give goods, transport, shelter or skills and want proof that it arrived.
4. **Organizations** that run relief work or a drop centre.
5. **Moderators and admins**, who work in the Desk (not a home-page audience).

Screen-reader, keyboard and low-vision use is a requirement for every group, not a separate persona.

## Product Purpose

VerifiedNepal is an independent, volunteer-run disaster-response site for Nepal. It does three jobs:

1. Mirrors official data (NDRRMA, OPMCM) in one fast bilingual view: rescue figures, person search, verified hotlines, relief locations.
2. Runs a moderated mutual-aid portal: people ask for help, helpers offer it, a moderator checks every request by phone before it is public, and each delivery is written to a public ledger.
3. Registers organizations and drop centres with a public goods ledger.

It started with the Rasuwa / Bhote Koshi / Trishuli flash flood of 26 August 2026 and now covers any disaster in all 77 districts.

Success for a visitor: they reach the right task (call, search, ask, give) in one tap and can check for themselves that what they read or gave is real.

## Positioning

Nothing a user submits is public until a named human moderator approves it, and every moderator action and every delivery is on a public record that needs no login. Asking for help needs no account: a short reference code stands in for one. No money ever passes through the platform.

## Operating Context

- Phones first: 320 px minimum width, 2G/3G, offline as a PWA with a visible live/snapshot indicator.
- Paper is an interface: claim sheets, the ledger and needs lists are printed by ward offices.
- Three bearer codes: reference code (the requester's receipt), claim code (shown when aid is collected), update code (a project committee's credential).
- Delivery milestones: Taken, Declared, Received, Handed over.
- Sharing happens on WhatsApp and Viber.

## Capabilities and Constraints

- Bilingual, English and Nepali as equals. Nepali is the default language. Every string exists in both. Nepali mode uses Nepali digits and Bikram Sambat dates. No tracked uppercase on Devanagari.
- Tap targets at least 44 px; text scale up to 150 %; high-contrast mode; everything reflows.
- No cookies, no analytics, no trackers.
- Stack: React 18, Vite, Tailwind 3, shadcn/ui primitives, lucide icons. No heavy animation libraries. Do not add font families.
- Only verified emergency numbers (`src/lib/helplines.ts`). The only donation link is the government PMDRF gateway.
- Public names are masked by the server ("Sita R."); location is district and ward only.
- The home page's rescue figures are specific to the 2026 Trishuli flood (NDRRMA pipeline).
- Not a government website. Every page must make that clear.

## Brand Commitments

- Name: "verifiedNepal" / "भेरिफाइड नेपाल". Logo files in `public/brand/`; the mark is not final and must not be restyled in code.
- The two Nepal flag colours, each with one job: blue `#003893` for official, verified and primary action; crimson `#B82020` for emergency, danger and errors.
- Typeface: Noto Sans with Noto Sans Devanagari.
- Tokens and component rules: `docs/DESIGN-GUIDELINES.md` and `src/styles.css`.
- Voice: plain, calm, short sentences. No hype.

## Evidence on Hand

- Official NDRRMA figures, live with a bundled snapshot (`public/data/`): 7,514 rescued, 4,898 rescue records, 11 relief locations (snapshot 2026-12-01).
- Official flood toll, NDRRMA, 3 November 2026: 1,457 deaths, 5,285 missing.
- Sentinel satellite before/after frames for 16 points along the Trishuli corridor (flood manifest on the CDN) and two ESA images in `public/images/`.
- 13 relief centres compiled and checked on 2026-09-08 (`src/data/relief-centers.json`).
- Ten hotlines verified against primary sources.
- Screenshots of every page in `public/how-to/`.
- Public source code on GitHub.

Absent on production as of 2026-12-01, and never to be invented: ledger entries, stories, incidents, projects, testimonials, partner logos, usage numbers. The dev environment holds seed data only. Where the home page shows how tracking works, it uses an example that is labelled as an example (owner decision, 2026-12-01).

## Product Principles

1. Verified is the product: say who checked a thing, and when.
2. The person in trouble comes first; the first screen is theirs.
3. Anyone can check: every claim links to the public record or the official source behind it.
4. No money on the platform, and say so before anyone asks.
5. Nepali and English are equals, on a cheap phone, on a bad connection.

## Accessibility & Inclusion

WCAG AA contrast, visible focus rings, 44 px targets, text scaling to 150 %, high-contrast mode, reduced motion respected, one `h1` per page with no skipped heading levels, focus moves to `main` on route change.
