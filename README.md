# Jun Xu · 徐俊

Two separate static sites, deployed together on GitHub Pages:

- `/xujun1569/`: English personal homepage (default for ORCID).
- `/xujun1569/zh/`: Chinese personal homepage. Language links stay inside the public site.
- `/xujun1569/ph1/`: preserved Chinese application profile, with its original papers, materials, and interactions.
- `/xujun1569/in/`: existing tracked entry, now forwards to `../ph1/?from=in`.

The personal and application sites do not link to each other. This is navigation separation; the application URL remains public.

## Editing and preview

Node.js is sufficient; no frontend package installation is needed.

```powershell
node scripts/build-home.mjs
node scripts/check-site.mjs
node --check home.js
node scripts/mock-server.mjs
```

Preview at `http://127.0.0.1:4173/xujun1569/`. The preview server accepts the same subdirectory paths as GitHub Pages and provides in-memory message/visit endpoints. It never sends preview messages to production. Stop it with Ctrl+C.

Interaction regression tests use JSDOM as a development-only dependency: run `npm ci --ignore-scripts`, then `npm test`. They cover all publication categories and date order, photo/atlas placement, independent atlas navigation, bilingual paper titles, language anchors, keyboard menu behavior, message feedback, failure draft preservation, rate limits, and the combined note/contact length boundary. They do not replace a browser layout review.

- `scripts/home-content.mjs`: paired English/Chinese homepage copy.
- `scripts/research-content.mjs`: bilingual atlas descriptions, publication categories, and all 14 published papers. The two Chinese articles use English titles verified from their PDF abstracts, alongside the original Chinese titles.
- `scripts/build-home.mjs`: shared semantic HTML template, metadata, and public sitemap generation.
- `index.html`, `zh/index.html`, `sitemap.xml`: generated files; rebuild after copy/template changes.
- `home.css`, `home.js`: public responsive styles and shared interactions.
- `screens.css`, `screens.js`: the personal layout and native-scroll navigation.
- `scripts/screens.test.mjs`: native scrolling, reading progress, and active-section regressions.
- `ph1/index.html`, `ph1/app.js`: original application profile, using parent-relative assets.
- `styles.css`, `app.js`, `admin.*`, `config.js`, `worker/`: existing application/admin/API code. The original root `app.js` is retained for provenance but no longer loaded by the personal homepage.

The public page uses native continuous scrolling, a sticky header, a thin reading progress bar, and an underline on the current navigation link. Four illustrated research questions sit alongside a research portrait. The latest paper also appears below the introduction. There is no wheel interception, animated page switching, or publication pagination.

All 14 papers are rendered statically, ordered by descending journal year and thematic relevance within each year. Each has one primary topic: Learning & AI (6), Knowledge & trust (3), Teachers & communities (3), or Digital society (2). The IHE paper (volume 72, article 101125) and the IPM paper retain their 2027 journal year, separate from online publication dates.

Core content, DOI/PDF links, and language navigation work without JavaScript. All 14 papers appear in order; topic filters hide only nonmatching items. Anchors account for the sticky header and reduced-motion settings.

Public messages use the existing `/api/message` service. The 1,000-character limit includes contact details; errors preserve the draft, submissions time out after 12 seconds, and all visible status text is localized. No live messages should be sent as part of testing.

## Publishing

The existing remote is `bigWhiteTofu/xujun1569`; both `main` and `gh-pages` previously pointed to the same site commit. Publish only after validation, without force pushing. Keep both page sets and shared assets in the published tree. The Worker handles login, visitor statistics and private messages separately from GitHub Pages.

## Third-party assets

Existing personal photographs are reused without modifying the image files. Cabinet Grotesk is served locally from Fontshare (Indian Type Foundry); its original CSS source is kept in `assets/fonts/cabinet-source.css`. GSAP 3.12.5 and ScrollTrigger 3.12.5 are vendored from the same jsDelivr package used by the original site; their license notices are preserved in the files.

## September 2026 content update

The application page lists 13 published papers and three current submissions: IHE in revision, IPM and JBR under review. IHE retains both review-complete and revision evidence. The other earlier submissions are no longer listed as current. JCAL links to its publisher record; no local full-text PDF was supplied. ESI status is dated May/June 2026, and h-index 6 is supplied by the site owner.

## December 2026 profile and administration

The public English and Chinese pages include the IHE study. The separate September application snapshot remains unchanged.

The extensionless /admin and /admin.html use the same HTML. One masked password input supports paste, autofill, and leading zeros. For local testing only, supply a throwaway six-digit MOCK_PIN to the mock server. Never use a real password for the preview.

Production login requires a six-digit string in the ADMIN_PASSWORD Worker secret, a strong independent ADMIN_TOKEN_SECRET and the ADMIN_LIMIT rate limit binding. Preserve the pre-existing IP_HASH_SECRET and D1 binding across updates. No admin password belongs in the client or in Git. The direct deployment script targets an existing Worker and inherits its secrets. Test form submissions on the local preview server only.
