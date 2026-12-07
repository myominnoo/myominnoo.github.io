# HUD spec: glass section bars and page ruler (M10)

Status: approved by the user on 2026-12-06 (all defaults). Built in M10.
Style source: the reference page https://getartcraft.com/apps. Copy style only. Do not copy its text, images, logos, or brand names.
The user asked for both features on 2026-12-06 and chose to build them before go-live.

## Goal
1. Each section starts with a glass bar. The bar sticks under the header while its section is on screen.
2. A ruler runs along the right edge. It shows where you are on the page, in percent.

## Part A. Glass section bars
1. Each bar is a label row, for example `01 / Academic`. Reuse the existing `.marker` row.
2. Position: `sticky`, `top: var(--nav-height)`, below the header in the stack order.
3. Look: page color at about 80% opacity, `backdrop-filter: blur(12px)`, hairline above and below. No shadow. No gradient. Square corners.
4. Both themes use tokens. Text keeps at least 4.5:1 contrast. Do not use `--faint` for text.
5. Pages: Academic, Work, and About. One bar for each section of the page, as on the reference.
6. No bar on Home, Search, 404, and Tokens.
7. A short note on the right side shows from 640px wide. It states the page place, for example `2 of 5`. It is hidden on phones.
8. Fallbacks: a solid background when `backdrop-filter` is not supported or when `prefers-reduced-transparency` is set. The bar does not print.

## Part B. Percent ruler
1. A fixed strip on the right edge, 60px wide, shown from 1024px wide. It is not shown below 1024px. Near 1024px it can touch the text edge; it fades out toward the left. It is not shown on touch screens.
2. Glass background with a blur and a fade toward the left.
3. 101 ticks, one for each 1% of the page height. The ticks scroll with the page. A number shows every 5%.
4. A box marks the visible part of the page. It has a percent readout.
5. A hover line follows the pointer and shows the percent at that place. A click jumps to that place.
6. No large section names on the ruler.
7. Plain script in `Base.astro` or a `Ruler.astro` component. No new package. Use a passive scroll listener, `requestAnimationFrame`, and a resize observer.
8. The ruler is decoration: `aria-hidden="true"`, `data-pagefind-ignore`, no focus stop. It does not move with `prefers-reduced-motion`. It does not print.
9. Pages: all pages except Search and 404.

## Acceptance checks
1. `npm run build` passes.
2. Bars stick in turn under the header on Academic, Work, and About at 375px, 768px, and 1280px.
3. The ruler shows at 1024px and wider, and not below. No horizontal scroll at any width.
4. Both themes: contrast of bar text and ruler numbers is at least 4.5:1.
5. Keyboard: no new focus stop. Existing focus rings still show.
6. Print preview shows neither bar effect nor ruler.
7. Lighthouse stays at 90 or more on every page. Accessibility stays at 100.
8. The ruler text is not in the search index.

## Tasks
| Task | Result | Check |
|---|---|---|
| S10.1 | Glass bar style in one shared place, used by Academic, Work, and About | Checks 2, 4, 6 |
| S10.2 | Ruler component with ticks, view box, and readout | Checks 3, 4, 5, 8 |
| S10.3 | Hover line and click to jump | Click moves to the right place |
| S10.4 | Run all checks | Checks 1 to 8 |

## Open questions (my default shown; reply "approve" to accept all)
1. Bars: one for each section (default) or one for each page.
2. Ruler from 1024px (the user chose this after the 1280px default did not show in the app pane).
3. Hover readout and click to jump: yes (default). Large section names: no (default).

## M10b. Ruler with two modes (added 2026-12-06; the user approved the plan and all three answers)
The reference ruler has two modes. Ours has one. Add the second mode and the section names.
1. **Rest and scroll mode (page scale).** The ruler is quiet: thin ticks, a light glass strip, few ticks in view. It slides with the page. A shaded box and a percent readout show the visible part. The glass is denser while the page scrolls.
2. **Hover mode (screen scale).** On hover, the ruler eases to fit the screen height. All 101 ticks, 0 to 100, show at once. The shaded box shows where you are on the whole page. A darker line follows the pointer and shows the percent. When the pointer leaves, the ruler eases back.
3. **Easing.** A script moves each value toward its target on every frame. No jump. With "reduce motion", the ruler switches modes without easing.
4. **Section names.** Each section has a short name in our own text and font, in sentence case, for example `Publications`. The name sits at the place of its section on the strip. A name for a section that is off screen sits at the top or bottom edge. A click on a name jumps to the section. A click anywhere else on the strip jumps to that place.
5. **Source of names.** Each section carries `data-ruler="Name"`. The script reads them. A page without names shows ticks only.
6. The strip stays `aria-hidden` and without a focus stop. The page links in the main text stay the way to move by keyboard.
7. Checks: contrast of names and numbers at least 4.5:1 in both themes; reduced motion; print; Lighthouse 90 or more; no horizontal scroll; the ruler text is not indexed.

| Task | Result | Check |
|---|---|---|
| S10.5 | Hover mode with easing | Ticks spread to the screen height on hover and return on leave |
| S10.6 | Shaded box and percent readout | The box follows the scroll in both modes |
| S10.7 | Section names with click to jump | A click on a name scrolls to its section |
| S10.8 | Run all checks | Item 7 |

## Home as a long page (added 2026-12-06 at the user's request)
The user asked to copy the Academic, Work, and About pages to the Home page, so that the ruler has sections to show.
1. **Home content.** The hero stays (name, tagline, intro, location). Below it come three full sections in this order: Academic, Work, About. Each section has its own glass bar (`01 / Academic`, `02 / Work`, `03 / About`).
2. **One text, two places.** The text must live in one place. Move the body of each page into a component (`AcademicBody`, `WorkBody`, `AboutBody`). The page and the Home page both use it. On Home, the page H1 becomes an H2. IDs stay unique on each page.
3. **The separate pages stay** at `/academic/`, `/work/`, and `/about/`. Other sites and the footer link to them. Nothing is removed.
4. **Search.** Pagefind indexes the full pages only. The sections on Home use `data-pagefind-ignore`, so a result does not point to two places.
5. **Door cards.** The two door cards on Home are not needed once the sections follow. I remove them. The header links stay.
6. **Duplicate text.** Home and the full pages repeat the same text. Search engines may treat the Home copy as a repeat. The full pages stay the main source for search. This is a known cost of the request.
7. **Reverses an earlier choice.** On 2026-12-06 you chose a trimmed Home. This request replaces that choice. The Home intro stays as it is.
8. **Contact.** The `#contact` anchor exists on both the About page and Home. The footer link still goes to `/about/#contact`.
9. Checks: one H1 on each page; no skipped heading level; no duplicate ID on a page; Pagefind returns each result once; all Home links work; Lighthouse 90 or more.

| Task | Result | Check |
|---|---|---|
| S10.9 | Three body components; the pages use them | The pages look the same as before |
| S10.10 | Home uses the components, with bars | Checks 1 to 9 |

## M10c. Names that dock and move with the scroll (added 2026-12-06; the user approved all three answers)
Source: measurements of the reference page. Style only.
1. **Three states for each section name.**
   - Past section: small (47% of full size), gray, in a stack under the header, 20px between names.
   - Current section: full size (34px), black, right under the past stack. With no past names it sits at about 85px from the top.
   - Upcoming section: small, gray, in a stack at the bottom edge of the screen, 20px between names.
   - All names are right-aligned to the strip.
2. **Scroll-linked change.** The change depends on the scroll, not on time. When the next section's top moves from about 370px to about 70px from the top of the screen, the incoming name grows from nothing to full size and turns black. The outgoing name shrinks, turns gray, and moves into the top stack.
3. **Letter by letter.** The script splits each name into letters. Each letter has its own delayed progress. The last letter leads and the first letter follows. Each letter travels a short path from lower on the strip into its place.
4. **Hover.** All names show at full size and in black at their place on the compressed ruler. The names open from the dock to the map positions with the same letter values.
5. **Caps.** Each stack shows at most 3 names. Extra names stay hidden until they come near the current name.
6. **Reduced motion.** No stagger. A name switches state at once.
7. All movement uses transforms. Layout does not shift.
8. Checks: the names stay clear of the header; 12 names on Home do not overlap; both themes; Lighthouse 90 or more; print hides them.

| Task | Result | Check |
|---|---|---|
| S10.11 | Letters and the three docked states | Names sit in the stacks at rest |
| S10.12 | Scroll-linked change with stagger | The change stops where you stop scrolling |
| S10.13 | Hover blends from the dock to the map | Hover and leave look smooth |
| S10.14 | Run all checks | Item 8 |

## One page (added 2026-12-06 at the user's request)
The user asked to drop the separate Academic, Work, and About pages. The header buttons stay and link to the sections on Home.
1. **Pages removed:** `/academic/`, `/work/`, and `/about/`. The three body components stay and are used on Home only. The user approves the removal of the three page files by approving this spec.
2. **Header buttons.** Academic goes to `/#academic`. Work goes to `/#work`. About goes to `/#about`. Search stays `/search/`. On Home, the button for the section on screen shows as the current one. This follows the scroll. On other pages (Search, 404, Tokens), the buttons go to Home sections.
3. **Footer.** Academic, Work, and Contact go to `/#academic`, `/#work`, and `/#contact`.
4. **Other links.** "Write to me" in the Work text goes to `/#contact`. The email link target changes from `/about/` to `/#contact`.
5. **Old addresses.** These go to the Home sections: `/academic/`, `/work/`, `/about/` and `/about.html`, `/contact.html`, `/projects`, `/r-shiny`, `/blog`. The files `public/about.html` and `public/contact.html` and the redirects in `astro.config.mjs` change to the new targets.
6. **Search.** Home is indexed in full again (remove `data-pagefind-ignore`). The text is on one page only, so a result does not repeat. A result opens Home at the section with the matching heading.
7. **Page head.** Home gets one title and one description that cover all three parts. The sitemap lists Home only (plus Search).
8. **Heading.** Home has one H1 (the name). Each section title is an H2.
9. **Title on Home.** The old page titles ("Research", "Work", "About") become H2 titles in their sections. The text stays the same.
10. **Docs.** Update `README.md`, `specs/deploy.md` (redirect list and the 8 live checks), `specs/project.md` (page table), and `specs/home.md`.
11. Checks: no link goes to a removed page; every old address redirects to the right section; the header current state follows the scroll; Pagefind returns each result once and the link opens the right section; Lighthouse 90 or more; `npm run build` has no error.

| Task | Result | Check |
|---|---|---|
| S10.15 | Header and footer links to the sections, with the current state | Items 2, 3 |
| S10.16 | Remove the three pages; add the redirects | Items 1, 4, 5 |
| S10.17 | Index Home in full; update the head and the sitemap | Items 6, 7, 8 |
| S10.18 | Update the docs and run all checks | Items 10, 11 |
