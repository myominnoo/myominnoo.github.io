# Search, sitemap, and page head spec (M7)

Status: updated with the user's answers on 2026-12-06. Waiting for the user to approve the changes (task S7.0). Two items changed from the first draft: analytics and the social preview image.
Text source: `specs/content.md` (Small pages). Style source: `specs/design-tokens.md`.
Paths: `/search/`, `/404`, `/sitemap-index.xml`, `/robots.txt`.

## Goal
Help people and search engines find the right page. Keep the site quiet: no tracking, no pop-ups.

## 1. Search (S7.1)
Pagefind already builds an index (`npm run build`). This task adds the search screen.

1. A page `/search/` with the Pagefind search box and results. Pagefind creates the index files in `dist/pagefind/`.
2. A header link "Search" on all pages. It opens `/search/`. It has an icon and the text label (the label is hidden on phones, but screen readers read it).
3. Search covers the page text of Home, Academic, Work, and About. It also covers the publication and example titles.
4. The search page is not itself indexed (`data-pagefind-ignore`). The `/tokens/` test page is not indexed.
5. Style: the Pagefind UI uses our tokens (colors, fonts, hairlines, square corners). Both themes work.
6. Without JavaScript, the page shows one line: "Search needs JavaScript." The rest of the site works without it.
7. The search runs in the browser. The site sends no search words to any server.

## 2. Sitemap and robots (S7.2)
1. A sitemap that lists each public page once: Home, Academic, Work, About, Search. It does not list `/tokens/` or the 404 page.
2. `robots.txt` allows all pages and gives the sitemap address.
3. The sitemap uses the site address `https://myominnoo.github.io` until the user sets a custom domain (M9).

## 3. Page head (S7.3)
Each page has:
1. A title (`Page | Myo Minn Oo`). Titles are in the page specs.
2. A description of 160 characters or fewer.
3. A canonical address.
4. Social preview text (title, description) and one image (see section 6).
5. `lang="en"`.
The `/tokens/` page keeps `noindex`.

## 4. 404 page (S7.3)
1. Text from `specs/content.md`: "This page does not exist." One link to the Home page.
2. Same header and footer. `noindex`.

## 5. Analytics (S7.4)
The user approved Google Analytics on 2026-12-06 and asked to use the measurement ID from the old website. The ID is in `00-superseded/_quarto.yml`. It is a public ID: it is visible in the source of any old page. It is not a secret.
1. Load Google Analytics 4 on the public pages. Do not load it on `/tokens/`, the search page, or the 404 page.
2. Do not load it in the local preview or in print.
3. Set `anonymize_ip` off by default in GA4 (nothing to set). Do not enable ads, signals, or cross-site features.
4. Add one plain line to the footer: "This site uses Google Analytics to count visits." It links to Google's page on how Google uses data.
5. No cookie banner for now. See question 3 below.

## 6. Social preview image (S7.5)
1. One image, 1200 by 630 pixels, PNG, in `public/`. All pages use it as `og:image` and `twitter:image`. The image has alt text.
2. Content: the name "Myo Minn Oo", the line "I work on how health evidence becomes fair health care.", and the label "Epidemiology and health equity". The image uses the site's fonts and light colors. It also has the portrait the user supplied on 2026-12-06. It has no logo and no other text.
3. I make it from HTML with the site's own fonts, and I render it to PNG with the headless browser. No image generator is needed. I do not copy any outside picture.
4. The user approves the image before it goes in the commit.

## Scope
In scope: the search page, the header link, the sitemap, `robots.txt`, page heads, and the 404 page.
Out of scope: a feed (there is no Notes page), a cookie banner (see question 3), per-page social images, and a custom domain.

## Acceptance checks
1. `npm run build` passes and builds the Pagefind index.
2. A search for a known word finds the right page. Test words: "tuberculosis" (Academic), "dashboards" (Work), "Winnipeg" (About).
3. The search page works at 375px, 768px, and 1280px, with no horizontal scroll, in both themes. Text keeps at least 4.5:1 contrast.
4. Keyboard: Tab reaches the search box and each result. The focus ring shows on each.
5. The sitemap lists all five public pages. It does not list `/tokens/` or the 404 page.
6. Each page has one title, one description, and one canonical address. A script checks this.
7. The 404 page shows for a wrong address in the preview and has one link to Home.
8. The Google Analytics script loads on the public pages only. It does not load on `/tokens/`, the search page, the 404 page, or the local preview. The footer line shows on every page.
9. No private data is in any new file or in the commit.

## Tasks
| Task | Result | Check |
|---|---|---|
| S7.1 | Search page and header link | Acceptance checks 1 to 4 |
| S7.2 | Sitemap and `robots.txt` | Acceptance check 5 |
| S7.3 | Page heads and the 404 page | Acceptance checks 6 and 7 |
| S7.4 | Add Google Analytics and the footer line | Acceptance check 8 |
| S7.5 | Social preview image | The image shows in a link preview test. The user approves it. |

## Answers from the user (2026-12-06)
1. **Search style:** the user asked for the reason first. See the chat. The recommendation is a separate `/search/` page.
2. **Sitemap tool:** use my recommendation, `@astrojs/sitemap`.
3. **Analytics:** use the Google Analytics ID from the old website.
4. **Social image:** make one. See section 6.

## Open questions for the user
1. **Search style.** Do you accept the separate `/search/` page?
2. **Analytics and cookies.** Google Analytics 4 sets cookies and sends visit data to Google. This changes the "quiet site, no tracking" idea in the setup spec. Do you accept the footer line without a cookie banner? A banner adds a pop-up. Canada's privacy law asks for clear notice. It does not ask for a banner in every case. If you have visitors from the EU, a banner is usually required.
3. **Image text.** Do you accept the image text in section 6?
