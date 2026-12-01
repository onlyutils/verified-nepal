# verifiedNepal design mock

Static HTML mocks of every page, built on one shared system. Open `index.html` in a browser; links stay inside this folder.

- `vn.css`: tokens and every shared component. The tokens are the ones in `src/styles.css`.
- `vn.js`: the header, emergency strip, footer and phone dock, plus language, text size, tabs, copy and share.
- `index.html`: the home page. It is generated (the map and place lists come from repo data). Edit `build/home.template.html` and rebuild; the command is at the top of `build/build_home.py`.

Nothing here is wired to the API. Records shown in lists are examples and are labelled as such.

## Who the pages are for

People in Nepal on a phone, on mobile data, often in a hurry. What that means for a page:

- **Nepali first.** The mock opens in Nepali. Every string has both languages. Reuse the Nepali already in `src/i18n/*.ts` word for word; write new Nepali only when no string exists, in plain words with तपाईं and -नुहोस् forms.
- **Reading is not a given.** About one person in four cannot read well. Put the action first, keep sentences short, pair main actions with an icon, and never hide the next step behind a paragraph.
- **A phone call beats a form.** Phone numbers are always `tel:` links. Only use numbers from `src/lib/helplines.ts` or the repo's data files.
- **Dates.** Bikram Sambat in Nepali text. In English give the AD date, and add the BS date when the repo states it. Do not convert dates yourself.
- **Digits.** Nepali digits in Nepali text, except phone numbers and codes, which stay Latin so they can be dialled or typed.
- **Passing it on.** Where the real page has share actions, use the share block: Viber, WhatsApp, Facebook, copy link.
- **Small screens.** No sideways scroll at 320 px. One column on a phone. Controls at least 44 px tall. Native `<select>`.

## Page skeleton

```html
<!doctype html>
<html lang="ne">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>verifiedNepal: PAGE NAME (design mock)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="vn.css">
</head>
<body>
<div data-vn="top"></div>
<main id="main">
  <div class="wrap wrap-narrow page-head">
    <a class="back" href="index.html"><svg class="i"><use href="#i-arrow"/></svg><span data-ne="गृहपृष्ठ">Home</span></a>
    <h1 data-ne="सहयोग माग्नुहोस्">Get help</h1>
    <p class="lead" data-ne="...">...</p>
  </div>
  <div class="wrap wrap-narrow page-body">
    ...
  </div>
</main>
<div data-vn="foot"></div>
<script src="vn.js"></script>
</body>
</html>
```

Width: `wrap-narrow` (46rem) for forms and reading, `wrap-mid` (64rem) for detail pages, plain `wrap` for lists and tables.

## Two languages

Leaf text: put English in the element and Nepali in `data-ne`. `vn.js` swaps them.

```html
<h2 class="h2" data-ne="के चाहिएको छ">What is needed</h2>
<input class="input" placeholder="Full name" data-ne-placeholder="पूरा नाम">
```

Text that contains other elements: use two spans.

```html
<p><span lang="en">Call <a class="tel" href="tel:1234">1234</a> first.</span><span lang="ne">पहिले <a class="tel" href="tel:1234">1234</a> मा फोन गर्नुहोस्।</span></p>
```

Never put `data-ne` on an element that has child elements; it replaces the whole content.

## Components (all in `vn.css`)

| Need | Markup |
|---|---|
| Page opening | `.page-head` with optional `.back`, one `h1`, `.lead`; `.page-head-row` + `.page-actions` when there are actions on the right |
| Headings inside a page | `.h2`, `.h3`. Big marketing-size heading: `.h-sec` |
| Bands | `.sec`, `.sec-tight`, `.sec-paper` |
| Columns | `.split` (7/5), `.split.split-even`, `.split.split-aside` (content + 20rem side), `.grid-2`, `.grid-3`, `.sticky` |
| Spacing | `.stack` (vertical, `style="--gap:1.5rem"`), `.cluster` (wrapping row) |
| Buttons | `.btn`, `.btn-quiet`, `.btn-danger`, `.btn-light`, `.btn-ghost-light`, `.btn-lg`, `.btn-sm`, `.btn-block`; text link `.link`; arrow that nudges on hover: `<svg class="i i-go">` |
| Form | `.form` > `fieldset.fieldset` > `legend` then `.field` (label + `.input` + `.hint` + `.err`), `.field-row` (two fields side by side), `.check`, `.seg` (radio group as segments), `.chips` (checkbox chips), `.form-actions`, code entry `.input.input-code` |
| Filters above a list | `.filters` of `.field` |
| Panel | `.panel`, `.panel-paper`, `.panel-blue`, `.panel-head`. Use panels for forms and side blocks, not for every list item |
| List of records | `ul.rows` > `li` (add `.row-split` for a right-hand side) with `.row-title`, `.row-meta`, `.row-text`, `.row-side` |
| Table | `.table-wrap > table.table`; add `.table-stack` so rows stack on a phone |
| Key and value | `dl.kv > div > dt + dd` |
| Numbers | `dl.figures > div > dt + dd` |
| Status | `.badge` + `.is-ok` (done, open, verified), `.is-info` (in motion, official), `.is-wait` (pending), `.is-bad` (problem), `.is-off` (inert). Category chip: `.tag` |
| Codes | `.codebox` (reference, blue), `.codebox.claim` (green), `.codebox.update` (amber): `.label` + `.code` + copy button `<button class="btn btn-quiet btn-sm" data-copy="RK7-4M2Q">` |
| Notices | `.alert` + `.is-info` / `.is-ok` / `.is-wait` / `.is-bad`, with an icon and `<p>` |
| Tabs | `<div class="tabs" role="tablist">` of `<button role="tab" id aria-controls aria-selected>`; panels `<div class="tabpanel" role="tabpanel" id hidden>` |
| Empty state | `.empty` with `<strong>` and a sentence |
| Load more | `.more-row` with a `.btn-quiet` |
| Numbered guide | `ol.guide > li > div` |
| Long text | `.prose`; side contents list `.toc` |
| Photo not available in the mock | `.ph` (16:10) or `.ph.ph-tall` with a word saying what the photo is |
| Phone number | `<a class="tel" href="tel:1234">` |
| Share | `<div class="share" data-share="https://verifiednepal.com/PATH" data-share-text="..."></div>` |
| Dialog shown as a state | `.dialog` with `.dialog-actions` |
| Example marker | `<span class="tag-example" data-ne="उदाहरण">Example</span>` once per list or record |
| Signed-in work surface | `.app` > `.app-top` + `.app-body` > `nav.app-nav` + `main.app-main`; counts row `dl.tally` |

Icons: `<svg class="i" aria-hidden="true"><use href="#i-NAME"/></svg>`. Names: arrow, down, out (external link), check, x, plus, menu, chevron, phone, search, help, missing, user, users, list, package, building, pin, copy, share, print, download, clock, shield, image, alert, info, file, chat, calendar, edit, flag, home.

## Other states

Show the main state at the top. Put other states the page needs (success with a code, empty list, signed-out gate, error) at the end, inside:

```html
<section class="mock-states">
  <div class="wrap wrap-narrow">
    <p><span class="mock-note">Mock: other states of this page</span></p>
    <div>
      <h2 class="h3">After sending</h2>
      ...
    </div>
  </div>
</section>
```

## Rules

- One `h1` per page. No label or kicker line above a heading.
- Rows and tables for lists. No grids of look-alike cards.
- Crimson (`--red`) is for emergencies, errors and destructive actions only. Blue is for official, verified and primary actions.
- No new colours, fonts, gradients or shadows. No emoji and no Unicode symbols as icons.
- No coloured left or right border on a box.
- Monospace only for codes.
- Real content only: field names, statuses and wording come from the page's source in `src/`. Example people use masked names such as "Sita R.". Do not invent organisations that look real, statistics, testimonials or phone numbers.
- Every page says, or links to the statement, that this is not a government website. The footer already does.

## File names

Public: `index`, `get-help`, `give-help`, `find-person`, `missing`, `poster`, `poster-view`, `me`, `drop-centers`, `drop-center`, `donation`, `ledger`, `audit`, `coverage`, `incidents`, `report-incident`, `projects`, `project`, `project-register`, `project-update`, `articles`, `article`, `article-editor`, `register-organization`, `info`, `privacy`, `how-to`, `flood-impact`, `climate`, `our-message`, `drones`, `sign-in`, `not-found`.

Signed in: `desk` (queue), `desk-boards`, `desk-print`, `desk-flags`, `desk-review` (projects, articles, stories, posters), `desk-orgs`, `desk-admin`, `org` (overview), `org-centers`, `org-center-ledger`, `org-needs`, `org-distributions`, `org-team`.
