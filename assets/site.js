/* Sayfa çizici. İçerik data/*.js dosyalarından gelir; burada düzenlemen gereken bir şey yok. */
(function () {
  const S = window.SITE, M = window.METRICS || { sources: [] }, P = window.PUBLICATIONS || { items: [] };
  const page = document.body.dataset.page || "home";

  /* ---------- dil ---------- */
  let lang = "tr";
  try { lang = localStorage.getItem("lang") || (navigator.language || "tr").slice(0, 2); } catch (e) {}
  if (lang !== "tr" && lang !== "en") lang = "en";
  const t = (o) => (o == null ? "" : typeof o === "string" ? o : (o[lang] ?? o.tr ?? ""));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const UI = {
    nav: { home: { tr: "Ana Sayfa", en: "Home" }, publications: { tr: "Yayınlar", en: "Publications" }, research: { tr: "Projeler ve Faaliyetler", en: "Projects and Activities" }, teaching: { tr: "Dersler", en: "Teaching" } },
    about: { tr: "Hakkımda", en: "About" },
    interests: { tr: "Araştırma alanları", en: "Research interests" },
    metrics: { tr: "Bilimsel etki", en: "Research impact" },
    mCite: { tr: "Atıf", en: "Citation" }, mH: { tr: "H-İndeks", en: "H-Index" }, mI10: { tr: "İ10-İndeks", en: "I10-Index" },
    pubs: { tr: "yayın", en: "publications" }, cites: { tr: "atıf", en: "citations" },
    asOf: { tr: "CV'deki değerler", en: "Figures from CV" },
    recent: { tr: "Seçilmiş yayınlar", en: "Selected publications" },
    allPubs: { tr: "Tüm yayınlar", en: "All publications" },
    positions: { tr: "Akademik ve idari görevler", en: "Academic and administrative appointments" },
    education: { tr: "Eğitim", en: "Education" },
    awards: { tr: "Ödüller ve burslar", en: "Awards and scholarships" },
    projects: { tr: "Projeler", en: "Research projects" },
    networks: { tr: "Uluslararası araştırma ağları", en: "International research networks" },
    service: { tr: "Hakemlik, panelistlik ve jüri üyelikleri", en: "Reviewing, panels and juries" },
    talks: { tr: "Seminerler ve konuşmalar", en: "Seminars and talks" },
    contact: { tr: "İletişim", en: "Contact" },
    search: { tr: "Başlık, yazar ya da dergi ara…", en: "Search title, author or venue…" },
    all: { tr: "Tümü", en: "All" }, allYears: { tr: "Tüm yıllar", en: "All years" },
    none: { tr: "Eşleşen yayın yok.", en: "No matching publications." },
    bib: { tr: "BibTeX", en: "BibTeX" }, copied: { tr: "Kopyalandı", en: "Copied" },
    pubIntro: { tr: "Liste Google Scholar dışa aktarımından üretilir; DOI'ler ORCID kaydından, indeks bilgileri CV'den alınır.", en: "The list is generated from my Google Scholar export; DOIs come from my ORCID record and index information from my CV." },
    updated: { tr: "Son güncelleme", en: "Last updated" },
    lang: { tr: "EN", en: "TR" }
  };
  const CATS = [
    ["journal_intl", { tr: "Uluslararası hakemli dergi makaleleri", en: "Articles in international peer-reviewed journals" }],
    ["journal_natl", { tr: "Ulusal hakemli dergi makaleleri", en: "Articles in national peer-reviewed journals" }],
    ["conf_intl", { tr: "Uluslararası bilimsel toplantı bildirileri", en: "International conference papers" }],
    ["conf_natl", { tr: "Ulusal bilimsel toplantı bildirileri", en: "National conference papers" }],
    ["book", { tr: "Kitaplar", en: "Books" }],
    ["thesis", { tr: "Tezler", en: "Theses" }]
  ];
  const SHORT = {
    journal_intl: { tr: "Uluslararası dergi", en: "Intl. journals" }, journal_natl: { tr: "Ulusal dergi", en: "National journals" },
    conf_intl: { tr: "Uluslararası bildiri", en: "Intl. conferences" }, conf_natl: { tr: "Ulusal bildiri", en: "National conferences" },
    book: { tr: "Kitap", en: "Books" }, thesis: { tr: "Tez", en: "Theses" }
  };

  /* ---------- ortak parçalar ---------- */
  const initials = S.name.split(/\s+/).filter((w, i, a) => i === 0 || i === a.length - 1).map((w) => w[0]).join("");
  const header = () => `
    <header class="top"><div class="wrap top-in">
      <a class="brand" href="index.html">${esc(S.name)}</a>
      <nav aria-label="${lang === "tr" ? "Ana menü" : "Main menu"}">
        ${["home", "publications", "research", "teaching"].map((k) => `<a href="${k === "home" ? "index" : k}.html"${k === page ? ' aria-current="page"' : ""}>${esc(t(UI.nav[k]))}</a>`).join("")}
      </nav>
      <button class="lang" type="button" id="lang" aria-label="Language">${t(UI.lang)}</button>
    </div></header>`;
  const footer = () => `
    <footer class="foot"><div class="wrap">
      <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
    </div></footer>`;
  const timeline = (rows) => `<ul class="tl">${rows.map((r) => `<li><span class="yr">${esc(r.years)}</span><span>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(t(r))}</a>` : esc(t(r))}${r.funder ? `<small>${esc(t(r.funder))}</small>` : ""}</span></li>`).join("")}</ul>`;
  const section = (title, body, id) => `<section class="block"${id ? ` id="${id}"` : ""}><h2>${esc(t(title))}</h2>${body}</section>`;

  /* ---------- yayın biçimlendirme ---------- */
  const authors = (p) => p.authors.map((a) => (a.me ? `<b>${esc(a.name)}</b>` : esc(a.name))).join(", ");
  function venueLine(p) {
    const bits = [];
    if (p.category === "thesis") bits.push(esc(t(p.thesis)), esc(lang === "en" && /Konya Teknik/.test(p.venue || p.publisher) ? "Konya Technical University" : (p.venue || p.publisher)));
    else {
      let v = p.venue ? `<i>${esc(p.venue)}</i>` : "";
      if (p.volume) v += `, ${esc(p.volume)}`;
      if (p.number) v += p.volume ? `(${esc(p.number)})` : `, ${esc(p.number)}`;
      if (p.pages) v += `, ${/^\d+$/.test(p.pages) ? "" : lang === "tr" ? "ss. " : "pp. "}${esc(p.pages)}`;
      if (v) bits.push(v);
      if (p.category === "book" && p.isbn) bits.push("ISBN " + esc(p.isbn));
      else if (p.publisher && !(p.venue || "").includes(p.publisher)) bits.push(esc(p.publisher));
    }
    return bits.filter(Boolean).join(". ");
  }
  function pubItem(p, compact) {
    const tags = [
      p.note ? `<span class="tag">${esc(t(p.note))}</span>` : ""
    ].join("");
    const links = [
      p.doi ? `<a href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI</a>` : "",
      !p.doi && p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${lang === "tr" ? "Bağlantı" : "Link"}</a>` : "",
      `<button type="button" class="bib" data-id="${p.id}">${t(UI.bib)}</button>`
    ].join("");
    return `<li class="pub" data-id="${p.id}">
      <div class="pub-yr">${p.year || ""}</div>
      <div class="pub-body">
        <div class="pub-title">${(p.doi || p.url) ? `<a href="${p.doi ? "https://doi.org/" + esc(p.doi) : esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</div>
        <div class="pub-auth">${authors(p)}</div>
        <div class="pub-venue">${venueLine(p)}${p.event ? ` <span class="ev">· ${esc(p.event)}</span>` : ""}</div>
        ${compact || !tags ? "" : `<div class="pub-meta">${tags}</div>`}
      </div></li>`;
  }
  function bibtex(p) {
    const type = { journal_intl: "article", journal_natl: "article", conf_intl: "inproceedings", conf_natl: "inproceedings", book: "book" }[p.category]
      || (/^(Doktora|PhD)/.test(p.thesis?.en || "") || /PhD/.test(p.thesis?.en || "") ? "phdthesis" : "mastersthesis");
    const first = (p.title.match(/[A-Za-zÇĞİÖŞÜçğıöşü]{4,}/) || ["pub"])[0].toLowerCase();
    const fields = {
      author: p.authors.map((a) => a.me ? "Çınar, Ömer Emin" : a.name).join(" and "),
      title: `{${p.title}}`,
      [type === "article" ? "journal" : type === "inproceedings" ? "booktitle" : type.endsWith("thesis") ? "school" : "publisher"]: type.endsWith("thesis") ? (p.venue || p.publisher) : type === "book" ? p.venue : p.venue,
      volume: p.volume, number: p.number, pages: p.pages && p.pages.replace("-", "--"),
      year: p.year, publisher: type === "book" ? null : p.publisher, isbn: p.isbn, doi: p.doi, url: p.doi ? null : p.url
    };
    return `@${type}{cinar${p.year || ""}${first},\n` + Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `  ${k} = {${v}}`).join(",\n") + "\n}";
  }

  /* ---------- sayfalar ---------- */
  const R = {};
  R.home = () => {
    // Seçilmiş yayınlar: atıf almış (OpenAlex) ya da overrides.json'da "selected": true olan, tez olmayan yayınlar; yeniden eskiye
    const recent = P.items.filter((p) => p.category !== "thesis" && (p.selected ?? (p.citations > 0))).sort((a, b) => (a.selectedOrder ?? 99) - (b.selectedOrder ?? 99) || (b.year || 0) - (a.year || 0));
    const num = (n) => Number(n).toLocaleString(lang === "tr" ? "tr-TR" : "en-US");
    const metrics = M.sources.filter((s) => s.citations != null).map((s) => {
      const cols = [[UI.mCite, s.citations], [UI.mH, s.h], [UI.mI10, s.i10]].filter(([, v]) => v != null);
      return `
      <a class="metric" href="${esc(s.url)}" target="_blank" rel="noopener">
        <span class="m-src">${esc(s.label)}</span>
        <span class="m-cols">${cols.map(([l, v]) => `<span class="m-col"><span class="m-lab">${t(l)}</span><span class="m-big">${num(v)}</span></span>`).join("")}</span>
      </a>`;
    }).join("");
    return `
      <section class="hero">
        <div class="avatar">${S.photo ? `<img src="${esc(S.photo)}" alt="${esc(S.name)}">` : `<span>${esc(initials)}</span>`}</div>
        <div>
          <p class="eyebrow">${esc(t(S.title))}</p>
          <h1>${esc(S.name)}</h1>
          ${S.affiliation.map((a) => `<p class="aff"><a href="${esc(a.url)}" target="_blank" rel="noopener"><b>${esc(t(a.inst))}</b> · ${esc(t(a.unit))}</a></p>`).join("")}
          <p class="tagline">${esc(t(S.tagline))}</p>
          <ul class="links"><li><a href="mailto:${esc(S.email)}">${lang === "tr" ? "E-posta" : "Email"}</a></li>${S.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul>
        </div>
      </section>
      ${section(UI.about, S.bio[lang].map((p) => `<p>${esc(p)}</p>`).join(""), "about")}
      ${section(UI.interests, `<ul class="chips">${S.interests.map((i) => `<li>${esc(t(i))}</li>`).join("")}</ul>`)}
      ${section(UI.metrics, `<div class="metrics">${metrics}</div>`)}
      <div class="grid2">
        ${section(UI.positions, timeline(S.positions))}
        ${section(UI.education, timeline(S.education))}
      </div>
      ${section(UI.recent, `<ol class="pubs">${recent.map((p) => pubItem(p, true)).join("")}</ol><p><a class="more" href="publications.html">${t(UI.allPubs)} →</a></p>`)}
      ${section(UI.awards, timeline(S.awards))}
      ${section(UI.contact, `<p>${(S.emails || [S.email]).map((m) => `<a href="mailto:${esc(m)}">${esc(m)}</a>`).join(" · ")}${(() => { const li = S.links.find((l) => l.label === "LinkedIn"); return li ? `<br><a href="${esc(li.url)}" target="_blank" rel="noopener">${esc(li.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : ""; })()}<br>${esc(t(S.office))}</p>`)}`;
  };

  R.publications = () => {
    const counts = Object.fromEntries(CATS.map(([k]) => [k, P.items.filter((p) => p.category === k).length]));
    const years = [...new Set(P.items.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);
    return `
      <h1 class="ptitle">${t(UI.nav.publications)}</h1>
      <div class="summary">${CATS.filter(([k]) => counts[k]).map(([k, l]) => `<a href="#${k}"><b>${counts[k]}</b><span>${esc(t(l))}</span></a>`).join("")}</div>
      <div class="filters">
        <input type="search" id="q" placeholder="${esc(t(UI.search))}" aria-label="${esc(t(UI.search))}">
        <select id="yr" aria-label="Year"><option value="">${t(UI.allYears)}</option>${years.map((y) => `<option>${y}</option>`).join("")}</select>
        <div class="seg" role="group">${[["", UI.all], ...CATS.filter(([k]) => counts[k])].map(([k, l]) => `<button type="button" data-cat="${k}"${k === "" ? ' class="on"' : ""}>${esc(k ? t(SHORT[k]) : t(l))}</button>`).join("")}</div>
      </div>
      <div id="plist"></div>`;
  };
  function drawPubs() {
    const q = (document.getElementById("q").value || "").toLocaleLowerCase(lang);
    const yr = document.getElementById("yr").value;
    const cat = document.querySelector(".seg button.on")?.dataset.cat || "";
    const hit = (p) => (!yr || String(p.year) === yr) && (!cat || p.category === cat) &&
      (!q || [p.title, p.venue, p.event, p.authors.map((a) => a.name).join(" ")].join(" ").toLocaleLowerCase(lang).includes(q));
    const html = CATS.map(([k, l]) => {
      const list = P.items.filter((p) => p.category === k && hit(p));
      return list.length ? `<section class="block" id="${k}"><h2>${esc(t(l))} <span class="n">${list.length}</span></h2><ol class="pubs">${list.map((p) => pubItem(p)).join("")}</ol></section>` : "";
    }).join("");
    document.getElementById("plist").innerHTML = html || `<p class="lead">${t(UI.none)}</p>`;
  }

  R.research = () => `
    <h1 class="ptitle">${t(UI.nav.research)}</h1>
    ${section(UI.projects, timeline(S.projects))}
    ${section(UI.networks, timeline(S.networks))}
    ${section(UI.service, timeline(S.service))}
    ${section(UI.talks, timeline(S.talks))}`;

  R.teaching = () => `
    <h1 class="ptitle">${t(UI.nav.teaching)}</h1>
    ${S.teaching.groups.map((g) => `<section class="tgroup"><h2 class="tg-title">${esc(t(g.title))}<span>${esc(t(g.uni))}</span></h2>
      ${g.terms.map((term) => `<div class="term"><h3>${esc(t(term.title))}</h3><ul class="courses">${term.items.map((c) => `<li><code>${esc(c.code)}</code><span>${esc(t(c.name))}<small>${esc(t(c.dept))}</small></span><em>${lang === "tr" ? `${c.year}. sınıf` : `${c.year}${["th","st","nd","rd"][c.year] || "th"} year`}</em></li>`).join("")}</ul></div>`).join("")}
    </section>`).join("")}`;

  /* ---------- çiz ---------- */
  function render() {
    document.documentElement.lang = lang;
    document.title = page === "home" ? `${t(S.titleShort || S.title)} ${S.name}` : `${t(UI.nav[page])} · ${S.name}`;
    document.getElementById("app").innerHTML = header() + `<main class="wrap">${(R[page] || R.home)()}</main>` + footer();
    document.getElementById("lang").onclick = () => { lang = lang === "tr" ? "en" : "tr"; try { localStorage.setItem("lang", lang); } catch (e) {} render(); };
    if (page === "publications") {
      drawPubs();
      document.getElementById("q").oninput = drawPubs;
      document.getElementById("yr").onchange = drawPubs;
      document.querySelectorAll(".seg button").forEach((b) => (b.onclick = () => { document.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b)); drawPubs(); }));
    }
  }
  function onBib(e) {
    const b = e.target.closest(".bib"); if (!b) return;
    const p = P.items.find((x) => x.id === b.dataset.id); if (!p) return;
    const li = b.closest(".pub"); let pre = li.querySelector("pre");
    if (pre) { pre.remove(); return; }
    pre = document.createElement("pre"); pre.textContent = bibtex(p); li.querySelector(".pub-body").appendChild(pre);
    try { navigator.clipboard.writeText(pre.textContent).then(() => { b.textContent = t(UI.copied); setTimeout(() => (b.textContent = t(UI.bib)), 1500); }); } catch (err) {}
  }
  document.getElementById("app").addEventListener("click", onBib);
  render();
})();
