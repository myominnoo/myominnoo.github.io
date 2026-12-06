# Search, sitemap, and page head spec (M7)

Status: draft. Waiting for user approval (task S7.0).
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
4. Social preview text (title, description). No image for now (see questions).
5. `lang="en"`.
The `/tokens/` page keeps `noindex`.

## 4. 404 page (S7.3)
1. Text from `specs/content.md`: "This page does not exist." One link to the Home page.
2. Same header and footer. `noindex`.

## 5. Analytics (S7.4)
None. The user decided "no analytics for now" in `specs/setup.md`. This task only records that decision. If the user changes it later, a new spec is needed.

## Scope
In scope: the search page, the header link, the sitemap, `robots.txt`, page heads, and the 404 page.
Out of scope: a feed (there is no Notes page), analytics, cookie banners, a social preview image, and a custom domain.

## Acceptance checks
1. `npm run build` passes and builds the Pagefind index.
2. A search for a known word finds the right page. Test words: "tuberculosis" (Academic), "dashboards" (Work), "Winnipeg" (About).
3. The search page works at 375px, 768px, and 1280px, with no horizontal scroll, in both themes. Text keeps at least 4.5:1 contrast.
4. Keyboard: Tab reaches the search box and each result. The focus ring shows on each.
5. The sitemap lists all five public pages. It does not list `/tokens/` or the 404 page.
6. Each page has one title, one description, and one canonical address. A script checks this.
7. The 404 page shows for a wrong address in the preview and has one link to Home.
8. The built site has no tracking script and no cookie. The browser network panel shows only requests to our own site.
9. No private data is in any new file or in the commit.

## Tasks
| Task | Result | Check |
|---|---|---|
| S7.1 | Search page and header link | Acceptance checks 1 to 4 |
| S7.2 | Sitemap and `robots.txt` | Acceptance check 5 |
| S7.3 | Page heads and the 404 page | Acceptance checks 6 and 7 |
| S7.4 | Record "no analytics" | Acceptance check 8 |

## Open questions for the user
1. **Search style.** A separate `/search/` page (my recommendation: simple, no pop-up) or a pop-up box in the header?
2. **Sitemap tool.** Use the official `@astrojs/sitemap` package (one new dependency, my recommendation), or write the file by hand (no new dependency, but you must update it when a page is added)?
3. **Analytics.** Do you still want none? The M7 task list says "only if the user approves".
4. **Social preview image.** Do you accept no image for now? A shared link then shows text only.
