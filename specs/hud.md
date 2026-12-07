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
