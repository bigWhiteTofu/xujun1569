import { mkdir, writeFile } from "node:fs/promises";
import { copy } from "./home-content.mjs";
import { atlas, papers, topics } from "./research-content.mjs";

const root = new URL("../", import.meta.url);
const origin = "https://bigwhitetofu.github.io/xujun1569/";
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const arrow = '<svg class="arrow" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 16 16 4 M4 4h12v12"/></svg>';
const mark = '<svg class="mark" viewBox="0 0 42 40" width="42" height="40" fill="none" aria-hidden="true"><path d="M3 9c7 0 13 3 18 9 4-6 10-9 18-9v21c-8 0-14 2-18 6-5-4-11-6-18-6Z" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/><path d="M21 18v17M9 16l6 3M9 22l6 3M27 23c3-3 6-4 9-4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="21" cy="6" r="4.4" fill="var(--pencil)"/></svg>';
const latest = papers.find(p => p.id === "ihe");
const orcid = "https://orcid.org/0000-0002-0557-2046";

export function renderHome(locale) {
  const t = copy[locale];
  const a = atlas[locale];
  const en = locale === "en";
  const base = locale === "en" ? "./" : "../";
  const url = origin + (locale === "en" ? "" : "zh/");
  const structured = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: t.lang,
    mentions: {
      "@type": "ScholarlyArticle", name: latest.title, url: latest.doi,
      author: latest.authors.map(name => ({ "@type": "Person", name })),
      isPartOf: { "@type": "PublicationVolume", volumeNumber: latest.volume,
        isPartOf: { "@type": "Periodical", name: latest.journal } },
    },
    mainEntity: {
      "@type": "Person",
      name: "Jun Xu",
      alternateName: "徐俊",
      url: origin,
      sameAs: [orcid],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "East China Normal University",
      },
    },
  };
  return `<!doctype html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(t.title)}</title>
  <meta name="description" content="${escape(t.description)}">
  <meta name="theme-color" content="#f8faf9">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${origin}">
  <link rel="alternate" hreflang="zh-CN" href="${origin}zh/">
  <link rel="alternate" hreflang="x-default" href="${origin}">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${escape(t.title)}">
  <meta property="og:description" content="${escape(t.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin}assets/jun-chalkboard.jpg">
  <meta property="og:image:alt" content="${escape(a.portraitAlt)}">
  <meta property="og:locale" content="${locale === "en" ? "en_US" : "zh_CN"}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${base}home-favicon.svg?v=20261213" type="image/svg+xml">
  <link rel="preload" href="${base}assets/fonts/cabinet-500.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}home.css?v=20261213-2">
  <link rel="stylesheet" href="${base}screens.css?v=20261213-2">
  <script type="application/ld+json">${JSON.stringify(structured)}</script>
</head>
<body id="top">
  <div id="scroll-progress" aria-hidden="true"></div>
  <a class="skip-link" href="#main">${t.skip}</a>
  <header class="masthead shell">
    <a class="wordmark" href="#top" aria-label="Jun Xu">${mark}<span>${t.name}</span></a>
    <nav id="site-nav" class="site-nav" aria-label="${en ? "Main navigation" : "主要导航"}">${["top","research","reading","field","hello"].map((id,i) => '<a href="#'+id+'">'+t.nav[i]+'</a>').join("")}</nav>
    <div class="nav-tools"><div class="language-switch" aria-label="Language / 语言"><a href="${base}" lang="en" hreflang="en" ${locale === "en" ? 'aria-current="page"' : ""}>EN</a><span aria-hidden="true">/</span><a href="${base}zh/" lang="zh-CN" hreflang="zh-CN" ${locale === "zh" ? 'aria-current="page"' : ""}>中文</a></div><button class="menu-toggle" hidden type="button" aria-expanded="false" aria-controls="site-nav">${t.menu}</button></div>
  </header>
  <main id="main" tabindex="-1">
    <section id="home" class="hero shell page-screen" data-label="${t.nav[0]}" tabindex="-1" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">${t.name}<span lang="${en ? "zh-CN" : "en"}">${t.otherName}</span></h1>
        <p class="affiliation">${t.intro}<span>${t.affiliation}</span></p>
        <p class="hero-lead">${t.lead}</p><p class="hero-bio">${t.bio}</p>
        <div class="hero-actions">
          <a class="button dark" href="#reading">${t.explore}<svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M8 1v15m-6-6 6 6 6-6"/></svg></a>
          <a class="text-link" href="${orcid}" target="_blank" rel="noopener noreferrer">ORCID ${arrow}</a>
          <a class="text-link" href="mailto:xujun1569@gmail.com">${t.email}${arrow}</a>
        </div>
      </div>
      <figure class="chalk-portrait">
        <img src="${base}assets/jun-chalkboard.jpg" width="1706" height="1279" fetchpriority="high" alt="${a.portraitAlt}">
        <svg class="annotation" viewBox="0 0 170 118" fill="none" aria-hidden="true"><path d="M5 94c38 23 92 14 122-24 18-23 15-48-5-45-24 4-32 40-9 46 20 5 44-25 48-64m-18 18 18-19 4 26" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </figure>
    </section>
    <aside class="featured" aria-label="${t.latest}">
      <div class="shell">
        <div class="latest-label"><svg width="24" height="28" viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M3 2h12l6 6v18H3ZM15 2v7h6M7 14h10M7 18h10M7 22h6"/></svg>${t.latest}</div>
        <div><a href="${latest.doi}" target="_blank" rel="noopener noreferrer" lang="en">${escape(latest.title)}${arrow}</a>
        <p lang="en">${escape(latest.journal)} <span>·</span> ${latest.volume} (${latest.year}), ${latest.article}</p></div>
      </div>
    </aside>
    <div class="atlas-layout shell">
    <section id="research" class="research-atlas page-screen" data-label="${t.nav[1]}" tabindex="-1" aria-labelledby="research-title">
      <h2 id="research-title">${a.title}</h2><p>${a.intro}</p>
      <figure class="atlas-art"><a href="${base}assets/research-wordcloud.png" target="_blank" rel="noopener noreferrer">
        <img src="${base}assets/research-wordcloud.png" width="1536" height="1024" loading="lazy" alt="${en ? "Jun’s silhouette formed from words including learning analytics, self-regulated learning and educational AI" : "由学习分析、自我调节学习和教育人工智能等研究关键词组成的徐俊肖像"}">
        <span>${a.hint} ${arrow}</span></a></figure>
    </section>
    <section id="directions" class="directions-screen page-screen" data-label="${t.nav[1]}" tabindex="-1" aria-label="${t.nav[1]}">
      <div class="research-trail">${a.directions
        .map(
          (d, i) =>
            `<article class="research-stop stop-${i}"><div class="trail-art" aria-hidden="true"><svg viewBox="0 0 200 170" fill="none">${
              [
                '<ellipse cx="100" cy="85" rx="77" ry="47" transform="rotate(-25 100 85)"/><ellipse cx="100" cy="85" rx="47" ry="72" transform="rotate(-25 100 85)"/><circle cx="100" cy="85" r="17"/><path d="M142 24l9 9-9 9-9-9zM27 100h16m-8-8v16"/><circle class="art-fill" cx="139" cy="131" r="6"/>',
                '<circle cx="78" cy="78" r="45"/><circle cx="122" cy="78" r="45"/><path d="M62 136c23 15 55 15 78 0M42 20l4 12m-16-4 12 4M100 42v72"/><path class="art-fill" d="M100 46c25 18 25 46 0 64-25-18-25-46 0-64z"/>',
                '<path d="M51 65l49 38 49-38M51 65l-8 63 57-25 57 25-8-63M51 65l49-33 49 33"/><circle cx="100" cy="32" r="14"/><circle cx="51" cy="65" r="17"/><circle cx="149" cy="65" r="17"/><circle cx="43" cy="128" r="12"/><circle cx="157" cy="128" r="12"/><circle class="art-fill" cx="100" cy="103" r="20"/>',
                '<path d="M24 138h152M38 138V86h31v52m14 0V49h34v89m14 0V73h31v65M49 101h9m-9 14h9m37-49h10m-10 18h10m-10 18h10m39-12h7m-7 17h7M26 58c28-48 94-45 143-17"/><path d="M157 27l13 14-18 6"/><circle class="art-fill" cx="100" cy="128" r="5"/>',
              ][i]
            }</svg></div><div class="trail-copy"><h3>${escape(d.name)}</h3><p>${escape(d.text)}</p></div></article>`,
        )
        .join("")}</div>
      <div class="atlas-methods"><span>${a.methodsLabel}</span><p>${a.methods.join('<span aria-hidden="true"> / </span>')}</p></div>
    </section>
    </div>
    <section id="reading" class="reading shell page-screen" data-label="${t.nav[2]}" tabindex="-1" aria-labelledby="reading-title">
      <div class="section-heading"><h2 id="reading-title">${t.readingTitle}</h2><p>${t.readingIntro}</p></div>
      <div class="reading-tools"><div class="filters" hidden role="group" aria-label="${locale === "en" ? "Filter papers by topic" : "按话题筛选论文"}">${["all", ...topics].map((filter, i) => `<button type="button" data-filter="${filter}" aria-pressed="${i === 0}">${t.filters[i]}</button>`).join("")}</div><span id="reading-count" role="status" data-suffix="${t.results}">${papers.length} ${t.results}</span></div>
      <div class="paper-list">${papers
        .map((p) => {
          const translated = Boolean(p.titleEn);
          const mainTitle = locale === "en" && translated ? p.titleEn : p.title;
          const mainLang = translated && locale === "zh" ? "zh-CN" : "en";
          const secondary = translated
            ? `<p class="paper-original"><span>${locale === "en" ? a.originalTitle : a.translation}</span><span lang="${locale === "en" ? "zh-CN" : "en"}">${escape(locale === "en" ? p.title : p.titleEn)}</span></p>`
            : "";
          const citation = p.authors ? `<p class="byline" lang="en">${p.authors.map(escape).join(", ")}</p>` : "";
          return `<article class="paper" id="paper-${p.id}" data-topic="${p.topic}" data-year="${p.year}">
            <div class="paper-year">${p.year}</div>
            <div class="paper-content">
              <p class="paper-meta" lang="${translated ? "zh-CN" : "en"}">${escape(p.journal)}${p.volume ? ` · ${p.volume}, ${p.article}` : ""}</p>
              <h3 lang="${mainLang}"><a href="${p.doi}" target="_blank" rel="noopener noreferrer">${escape(mainTitle)}</a></h3>
              ${secondary}${citation}
              <p class="paper-note">${escape(p[locale])}</p>
              ${p.distinction ? `<p class="distinction">${escape(p.distinction[locale])}</p>` : ""}
            </div>
            <div class="paper-links"><a href="${p.doi}" target="_blank" rel="noopener noreferrer" aria-label="DOI · ${escape(mainTitle)}">DOI ${arrow}</a>${p.pdf ? `<a href="${base}assets/publications/${p.pdf}" target="_blank" rel="noopener noreferrer" aria-label="PDF · ${escape(mainTitle)}">${a.pdf} ${arrow}</a>` : ""}</div>
          </article>`;
        })
        .join("")}</div>
      <div class="reading-end"><a class="text-link" href="${orcid}" target="_blank" rel="noopener noreferrer">${t.fullRecord}${arrow}</a><small>${t.indexNote}</small></div>
    </section>
    <section id="field" class="field-note shell page-screen" data-label="${t.nav[3]}" tabindex="-1" aria-labelledby="field-title">
      <figure class="landscape"><img src="${base}assets/jun-grassland.jpg" width="1706" height="1279" loading="lazy" alt="${t.photoAlt}"></figure>
      <div class="field-copy"><h2 id="field-title">${t.fieldTitle}</h2><p>${t.fieldText}</p></div>
    </section>
    <section id="hello" class="contact page-screen" data-label="${t.nav[4]}" tabindex="-1" aria-labelledby="hello-title"><div class="shell contact-grid">
      <div class="contact-copy"><h2 id="hello-title">${t.contactTitle}</h2><p>${t.contactIntro}</p>
      <a class="email-address" href="mailto:xujun1569@gmail.com">xujun1569@gmail.com ${arrow}</a>
      <div class="contact-links"><button id="copy-email" type="button" hidden>${t.copy}</button><a href="${orcid}" target="_blank" rel="noopener noreferrer">ORCID ${arrow}</a></div><p id="copy-status" class="status" role="status"></p></div>
      <form id="message-form" class="note-form" hidden data-sending="${t.sending}" data-sent="${t.sent}" data-failed="${t.failed}" data-limited="${t.limited}" data-length="${t.length}" data-copied="${t.copied}" data-copy-failed="${t.copyFailed}"><h3>${t.formTitle}</h3><div class="form-pair"><label>${t.nameLabel}<small>${t.optional}</small><input name="displayName" maxlength="80" autocomplete="name"></label><label>${t.contactLabel}<small>${t.optional}</small><input name="contact" maxlength="100" placeholder="${t.contactPlaceholder}"></label></div><label>${t.messageLabel}<textarea name="message" rows="4" maxlength="1000" minlength="2" required placeholder="${t.placeholder}"></textarea></label><input class="honeypot" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="form-bottom"><span id="message-count" aria-label="${t.countLabel}">0 / 1000</span><button class="button light" type="submit">${t.submit}${arrow}</button></div><p id="message-status" class="status" role="status"></p><p class="privacy">${t.privacy}</p></form>
      <noscript><p>${t.noscript}</p></noscript></div></section>
  </main>
  <footer class="footer shell"><a class="footer-signature" href="#top">${mark}${t.name}</a><p>${t.footer}</p><a href="#top">${t.top}<span aria-hidden="true">↑</span></a></footer>
  <script src="${base}config.js?v=20260824-3" defer></script>
  <script src="${base}home.js?v=20261213-2" defer></script>
  <script src="${base}screens.js?v=20261213-2" defer></script>
</body>
</html>
`.replace(/^[ \t]+\n/gm, "");
}

await mkdir(new URL("zh/", root), { recursive: true });
await writeFile(new URL("index.html", root), renderHome("en"));
await writeFile(new URL("zh/index.html", root), renderHome("zh"));
await writeFile(
  new URL("sitemap.xml", root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "zh/"].map((path) => `<url><loc>${origin}${path}</loc></url>`).join("")}</urlset>\n`,
);
console.log("Built English homepage, Chinese homepage, and sitemap.");
