/* verifiedNepal design mock: shared shell and behaviour.
   Load at the end of <body>. Put <div data-vn="top"></div> first in <body> and <div data-vn="foot"></div> last
   on public pages. Signed-in work pages (the Desk, My organization) write their own .app-top and use the same
   data- attributes. See README.md. */
(() => {
  const root = document.documentElement;
  const BRAND = "../../../public/brand/";
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode: the choice lasts for this page only */ } },
  };
  const params = new URLSearchParams(location.search);
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\?.*$/, "");
  const t = (en, ne) => `<span lang="en">${en}</span><span lang="ne">${ne}</span>`;
  const icon = (name, extra = "") => `<svg class="i ${extra}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  // Icons: one 24px grid, 2px round strokes (lucide geometry).
  const ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    help: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/>',
    missing: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5"/><path d="m22 8-5 5"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M12 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
    print: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>',
    edit: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  };
  const sprite = document.createElement("div");
  sprite.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${body}</symbol>`).join("")}</svg>`;
  document.body.prepend(sprite.firstChild);

  // Site map. Order matters: the first five are the header, the rest sit under "More".
  const MAIN = [
    ["get-help.html", "Get help", "सहयोग माग्नुहोस्"],
    ["give-help.html", "Give help", "सहयोग दिनुहोस्"],
    ["find-person.html", "Find a person", "व्यक्ति खोज्नुहोस्"],
    ["drop-centers.html", "Drop centres", "सङ्कलन केन्द्र"],
    ["ledger.html", "Ledger", "लेजर"],
  ];
  const MORE = [
    ["missing.html", "Someone is missing", "कोही हराउनुभयो?"],
    ["poster.html", "Missing person poster", "हराएको व्यक्तिको पोस्टर"],
    ["incidents.html", "Incidents", "विपद्हरू"],
    ["projects.html", "Projects", "परियोजनाहरू"],
    ["articles.html", "Articles", "लेख"],
    ["coverage.html", "Coverage by ward", "वडा अनुसार पहुँच"],
    ["audit.html", "Audit log", "अडिट लग"],
    ["flood-impact.html", "Flood, before and after", "बाढीअघि र पछि"],
    ["drones.html", "Drone tasking", "ड्रोन कार्य"],
    ["climate.html", "Climate", "जलवायु"],
    ["our-message.html", "Our message", "हाम्रो सन्देश"],
    ["info.html", "Info and help", "जानकारी / सहयोग"],
    ["how-to.html", "How it works", "कसरी काम गर्छ"],
  ];
  const link = ([href, en, ne]) => `<a href="${href}"${href === page ? ' aria-current="page"' : ""}>${t(en, ne)}</a>`;

  const top = document.querySelector('[data-vn="top"]');
  if (top) {
    top.outerHTML = `
<a class="skip" href="#main">${t("Skip to main content", "मुख्य सामग्रीमा जानुहोस्")}</a>
<aside class="strip on-dark" aria-label="Emergency numbers">
  <div class="wrap strip-in">
    <p class="strip-nums">
      <span>${t("In danger?", "जोखिममा?")}</span>
      <a href="tel:1234">${icon("phone")}<span class="strip-long">${t("Disaster hotline", "विपद् हटलाइन")}</span> <b class="num">1234</b></a>
      <a href="tel:100">${t("Police", "प्रहरी")} <b class="num">100</b></a>
      <a href="tel:102">${t("Ambulance", "एम्बुलेन्स")} <b class="num">102</b></a>
    </p>
    <p class="strip-side">
      <a href="index.html#numbers">${t("All emergency numbers", "सबै आपतकालीन नम्बर")}</a>
      <span class="live"><i></i>${t("Live · updated 21:48", "प्रत्यक्ष · अद्यावधिक २१:४८")}</span>
    </p>
  </div>
</aside>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="index.html"><img src="${BRAND}logo-mark.svg" alt="" width="36" height="36">${t("Verified Nepal", "भेरिफाइड नेपाल")}</a>
    <nav class="nav" aria-label="Primary">
      ${MAIN.map(link).join("")}
      <details class="more"><summary>${t("More", "थप")}${icon("chevron")}</summary><div class="pop">${MORE.map(link).join("")}</div></details>
    </nav>
    <div class="tools">
      <button class="tool" type="button" data-lang-toggle aria-label="Switch language">${t("नेपाली", "English")}</button>
      <button class="tool tool-plain" type="button" data-text-size aria-label="Change text size">Aa</button>
      <a class="signin" href="sign-in.html">${t("Sign in", "साइन इन")}</a>
      <details class="menu">
        <summary aria-label="Menu">${icon("menu")}</summary>
        <nav class="pop" aria-label="Menu">${MAIN.map(link).join("")}<hr>${MORE.map(link).join("")}<hr>
          <a href="me.html">${t("My page", "मेरो पृष्ठ")}</a><a href="org.html">${t("My organization", "मेरो संस्था")}</a><a href="sign-in.html">${t("Sign in", "साइन इन")}</a></nav>
      </details>
    </div>
  </div>
</header>`;
  }

  const foot = document.querySelector('[data-vn="foot"]');
  if (foot) {
    const col = (en, ne, links) => `<div><h3>${t(en, ne)}</h3><ul>${links.map((l) => `<li>${link(l)}</li>`).join("")}</ul></div>`;
    foot.outerHTML = `
<footer class="foot on-dark">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-about">
        <span class="foot-brand"><img src="${BRAND}logo-mark-light.svg" alt="" width="36" height="36">${t("Verified Nepal", "भेरिफाइड नेपाल")}</span>
        <p>${t("An independent site run by volunteers. It is not a government website. In an emergency, call the official numbers.", "स्वयंसेवकले चलाएको स्वतन्त्र साइट। यो सरकारी वेबसाइट होइन। आपतकालमा आधिकारिक नम्बरमा फोन गर्नुहोस्।")}</p>
      </div>
      ${col("If you need help", "सहयोग चाहिएमा", [["get-help.html", "Ask for help", "सहयोग माग्नुहोस्"], ["find-person.html", "Find a person", "व्यक्ति खोज्नुहोस्"], ["missing.html", "Someone is missing", "कोही हराउनुभयो?"], ["poster.html", "Make a poster", "पोस्टर बनाउनुहोस्"], ["me.html", "My page", "मेरो पृष्ठ"]])}
      ${col("If you can help", "सहयोग गर्न सक्नुहुन्छ भने", [["give-help.html", "Checked requests", "जाँच गरिएका अनुरोध"], ["drop-centers.html", "Drop centres", "सङ्कलन केन्द्र"], ["projects.html", "Projects", "परियोजनाहरू"], ["register-organization.html", "Register an organization", "संस्था दर्ता गर्नुहोस्"], ["report-incident.html", "Report a local incident", "स्थानीय विपद् रिपोर्ट गर्नुहोस्"]])}
      ${col("Check our work", "हाम्रो काम जाँच्नुहोस्", [["ledger.html", "Public ledger", "सार्वजनिक लेजर"], ["audit.html", "Audit log", "अडिट लग"], ["coverage.html", "Coverage by ward", "वडा अनुसार पहुँच"], ["privacy.html", "Privacy and terms", "गोपनीयता र सर्त"], ["desk.html", "The Desk", "डेस्क"]])}
      ${col("About", "बारेमा", [["how-to.html", "How it works", "कसरी काम गर्छ"], ["info.html", "Data sources", "तथ्याङ्क स्रोत"], ["articles.html", "Articles", "लेख"], ["our-message.html", "Our message", "हाम्रो सन्देश"], ["org.html", "My organization", "मेरो संस्था"]])}
    </div>
    <div class="foot-base">
      <span class="live"><i></i>${t("Live · updated 21:48", "प्रत्यक्ष · अद्यावधिक २१:४८")}</span>
      <span>${t("Design mock, December 2026. Example records are labelled. Links stay inside the mock.", "डिजाइन नमुना, मंसिर २०८३। उदाहरण अभिलेखमा लेबल लगाइएको छ। लिङ्क नमुनाभित्रै खुल्छन्।")}</span>
    </div>
  </div>
</footer>
<nav class="dock no-print" aria-label="Quick actions">
  <a class="dock-call" href="tel:1234">${icon("phone")}${t("Call 1234", "फोन 1234")}</a>
  <a href="get-help.html"${page === "get-help.html" ? ' aria-current="page"' : ""}>${icon("help")}${t("Ask for help", "सहयोग माग्नुहोस्")}</a>
  <a href="find-person.html"${page === "find-person.html" ? ' aria-current="page"' : ""}>${icon("search")}${t("Find a person", "व्यक्ति खोज्नुहोस्")}</a>
</nav>`;
    document.body.classList.add("has-dock");
  }

  // Language: Nepali first, as on the live site. The choice is remembered across mock pages.
  function setLang(lang) {
    root.lang = lang;
    document.querySelectorAll("[data-ne]").forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = lang === "ne" ? el.dataset.ne : el.dataset.en;
    });
    document.querySelectorAll("[data-ne-placeholder]").forEach((el) => {
      if (el.dataset.enPlaceholder === undefined) el.dataset.enPlaceholder = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", lang === "ne" ? el.dataset.nePlaceholder : el.dataset.enPlaceholder);
    });
    // Stacked tables on phones show the column heading above each cell.
    document.querySelectorAll(".table-stack").forEach((table) => {
      const heads = [...table.querySelectorAll("thead th")].map((th) => th.innerText.trim());
      table.querySelectorAll("tbody tr").forEach((tr) => [...tr.children].forEach((cell, i) => {
        if (cell.tagName === "TD" && heads[i]) cell.dataset.label = heads[i];
      }));
    });
  }
  setLang(params.get("lang") || store.get("vn-mock:lang") || "ne");
  document.querySelectorAll("[data-lang-toggle]").forEach((button) => button.addEventListener("click", () => {
    const next = root.lang === "ne" ? "en" : "ne";
    store.set("vn-mock:lang", next);
    setLang(next);
  }));

  const sizes = ["100%", "112.5%", "125%", "150%"];
  let size = Math.max(0, sizes.indexOf(store.get("vn-mock:size")));
  root.style.fontSize = sizes[size];
  document.querySelectorAll("[data-text-size]").forEach((button) => button.addEventListener("click", () => {
    size = (size + 1) % sizes.length;
    root.style.fontSize = sizes[size];
    store.set("vn-mock:size", sizes[size]);
  }));

  // Tabs: any [role=tablist] with [role=tab aria-controls] buttons.
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((other) => {
        const on = other === tab;
        other.setAttribute("aria-selected", String(on));
        other.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      list.dispatchEvent(new CustomEvent("vn:tab", { detail: tab.id, bubbles: true }));
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        const next = tabs[(i + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });

  // Copy buttons: <button data-copy="TEXT"> shows a tick for two seconds.
  document.querySelectorAll("[data-copy]").forEach((button) => button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(button.dataset.copy); } catch { /* file:// may block the clipboard */ }
    button.classList.add("is-copied");
    const use = button.querySelector("use");
    const before = use && use.getAttribute("href");
    if (use) use.setAttribute("href", "#i-check");
    setTimeout(() => { button.classList.remove("is-copied"); if (use) use.setAttribute("href", before); }, 2000);
  }));

  // Share: <div class="share" data-share="URL" data-share-text="..."> gets the channels people in Nepal pass links on.
  document.querySelectorAll("[data-share]").forEach((box) => {
    const url = box.dataset.share || "https://verifiednepal.com/";
    const text = encodeURIComponent(`${box.dataset.shareText || "verifiedNepal"} ${url}`);
    box.innerHTML = `
      <a class="btn btn-quiet btn-sm" href="viber://forward?text=${text}">${icon("share")}Viber</a>
      <a class="btn btn-quiet btn-sm" href="https://wa.me/?text=${text}">${icon("share")}WhatsApp</a>
      <a class="btn btn-quiet btn-sm" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">${icon("share")}Facebook</a>
      <button class="btn btn-quiet btn-sm" type="button" data-copy="${url}">${icon("copy")}${t("Copy link", "लिङ्क कपी गर्नुहोस्")}</button>`;
    box.querySelector("[data-copy]").addEventListener("click", async (event) => {
      try { await navigator.clipboard.writeText(url); } catch { /* ignored in the mock */ }
      event.currentTarget.querySelector("use").setAttribute("href", "#i-check");
    });
  });

  // Close open header menus when the visitor clicks elsewhere.
  document.addEventListener("click", (event) => {
    document.querySelectorAll("details.more[open], details.menu[open]").forEach((details) => {
      if (!details.contains(event.target)) details.open = false;
    });
  });
})();
