# TASKS.md

Read `AGENTS.md` first. Then read `specs/project.md`.

How to use this file:
- Status values: `todo`, `doing`, `done`, `blocked`.
- Do one small task at a time. Change its status when you start and when you finish.
- Commit after each small task (S). Commit and push after each major task (M).
- A task is done only when its check passes.
- Write a spec in `specs/` and get approval before you build a page.

## Handoff note
Current task: the folder `00-superseded` is deleted (approved 2026-12-06; the files stay in the Git history and in the backup bundle). Before that: new favicons (engraved portrait), repo clean-up (unused logo removed, `.claude/launch.json` tracked), and `docs/design-system.md` (how other repositories match this style) are done and wait for the push. Contact is in the nav bar; the portrait has a hover state. Before that: the unused files `ThemeCell.astro`, `DoorCard.astro`, and `src/assets/portrait.jpg` are deleted (approved 2026-12-06). Old specs still name `ThemeCell` and `DoorCard` as history. Before that: the site is live (force-push done 2026-12-06). The CV moved to `/files/myominnoo-cv.pdf`, because `/cv/` belongs to the repository `myominnoo/cv`. Next: check the live CV link; the user tests Safari, Firefox, and a phone (S8.3). Before that: the GitHub Pages source is now GitHub Actions (changed on 2026-12-06 with the user's yes). Next: the final yes for the force-push of `redesign` to `main`, then the 8 live checks. Before that: the user approved all key paper summaries and example texts on 2026-12-06. Next: go-live (M9) needs two separate final yes answers (Pages source change, then force-push of `redesign` to `main`). Before that: the new page flow (CV link in hero, Contact and footer; Academic has 4 bars; Work has a Work experience bar) is built (`specs/home-pitch.md`, Page flow). Before that: the year rail (sticky years with rolling digits; spec in `specs/hud.md`, revert steps in item 5) is built and needs the user's check. Before that: motion (reveal on load and scroll, Lenis smooth scrolling) is built (`specs/hud.md`, Motion); the user checks it in the preview; Lighthouse is not run yet. Before that: the CV and the site are aligned (budget example removed, 40+ everywhere, first-author fix, Switzerland, funding wording, new Presentations and Training bars, Data and tools details). The public CV is at `public/files/myominnoo-cv.pdf`, built by `.local/cv/build.py` (not in git; run with `PUBLIC=1`). Waiting for the user to approve the commit. M11 is built (`specs/home-pitch.md`). Next: the user reviews the summaries and examples, then go-live (M9). Items from the private jobs files enter the site only with the user's per-item approval. M10c is done (docked names, one page). Next: the user checks the preview, then go-live (M9). M10b is done (two-mode ruler, section names, long Home). The user checks them in the preview. M10 is done (glass bars and ruler; spec `specs/hud.md`). Next: M9, before go-live. The user checks the bars and ruler in the preview. Done: deploy workflow, redirects for five old addresses, README. Next: the user tests Safari, Firefox, and a phone (S8.3), (the four doubtful publication records are removed; the user confirmed on 2026-12-06 that they are not theirs), and approves the preview (S9.2). Then ask for a final yes on: the Pages source change and the force-push of the clean branch to `main` (S9.3). The `/tokens/` page stays. Backup bundle of the old history: `~/myominnoo.github.io-before-rewrite-2026-12-06.bundle`.
Last result: `specs/work.md` is written (draft). It proposes six public candidate examples.
Blockers: none for M5. The public CV file is still to come (drop it at `public/files/myominnoo-cv.pdf`). Separate item: the user must approve `.ua/.understandignore` before the repository analysis scan starts.

---

## M0 Prepare
Result: the old site is archived. The new project has a clean base.

- [x] S0.1 Make the `redesign` branch. Check: `git branch` shows it.
- [x] S0.2 Add `.local/` and `.DS_Store` to `.gitignore`. Check: `git status` ignores a test file in `.local/`.
- [x] S0.3 Use `git mv` to move old files into `00-superseded/`. Keep `.git`, `AGENTS.md`, `CLAUDE.md`, `TASKS.md`, `specs/`, `.gitignore`. Check: root has only these files and `00-superseded/`.
- [x] S0.4 Remove `.DS_Store` files from Git tracking. Check: `git ls-files | grep DS_Store` shows nothing.
- [x] M0 done: commit and push the `redesign` branch.

## M1 Reference style
Result: design tokens from the reference site.

- [x] S1.1 Open https://getartcraft.com/apps. Record colors and fonts in `specs/design-tokens.md`. Check: the user approves.
- [x] S1.2 Record spacing, grid, cards, navigation bar, and hover effects in the same file. Check: each item has a value.
- [x] S1.3 Record the mobile layout in the same file. Check: it has values for phone and tablet.
- [x] M1 done: commit and push.

## M2 Project set-up
Result: an empty Astro site builds and deploys to a preview.

- [x] S2.1 Write `specs/setup.md`. Check: the user approves the stack.
- [x] S2.2 Start the Astro project. Check: `npm run build` passes.
- [x] S2.3 Write `src/styles/tokens.css` from the approved tokens. Check: a test page uses the tokens.
- [x] S2.4 Add the shared layout: header, navigation, footer. Check: it shows on every page.
- [x] S2.5 Add light and dark themes. Check: both themes show correctly.
- [x] S2.6 Add the GitHub Actions workflow for build and preview. Check: the workflow passes.
- [x] M2 done: commit and push.

## M3 Home page (first vertical slice)
Result: the Home page works from data to screen.

- [x] S3.1 Write `specs/home.md`. Check: the user approves.
- [x] S3.2 Add the `profile` data file. Check: it has name, tagline, and location only. No private data.
- [x] S3.3 Build the Home page. Check: it works on phone, tablet, and desktop.
- [x] S3.4 Check accessibility for the page. Check: contrast and keyboard use pass.
- [x] M3 done: commit and push.

## M4 Academic page
Result: the Academic page works.

- [x] S4.1 Write `specs/academic.md`. Check: the user approves.
- [x] S4.2 Add the `publications` data file. Source: public records (ORCID, Google Scholar, DOI) and the CV. Check: each paper has a DOI link.
- [x] S4.3 Build the research, publications, and teaching sections. Check: the page reads from the data file.
- [x] S4.4 Add the CV download. Check: the link opens the CV. The user approves the file.
- [x] S4.5 Add the print style sheet. Check: the print preview is clean.
- [x] M4 done: commit and push.

## M5 Work page
Result: the Work page works. It is quiet.

- [x] S5.1 Write `specs/work.md`. Check: the user approves.
- [x] S5.2 Add the `projects` data file from public information and the CV. Check: each project has problem, method, and result.
- [x] S5.3 Ask the user to approve each item from the `jobs` directory before use. Check: the user approves each item in chat. Record only approved items.
- [x] S5.4 Build the Work page. Check: no buttons, no pop-ups, no prices, no testimonials.
- [ ] M5 done: commit and push.

## M6 About and Contact pages
Result: both pages work.

- [x] S6.1 Write `specs/about-contact.md`. Check: the user approves.
- [x] S6.2 Build the About page. Source: public information and the CV. Check: the user approves the text.
- [x] S6.3 Build the Contact page with one email link. Check: the link works.
- [x] M6 done: commit and push.

## M7 Search and feeds
Result: search, sitemap, and feed work.

- [x] S7.0 Write `specs/search-seo.md`. Check: the user approves.
- [x] S7.1 Add Pagefind. Check: a search for a known word finds the right page.
- [x] S7.2 Add the sitemap. Check: it lists all pages.
- [x] S7.3 Add page titles and descriptions. Check: each page has both.
- [x] S7.4 Add Google Analytics and a footer line. The user approved it on 2026-12-06. Check: it loads on public pages only.
- [x] S7.5 Make the social preview image. Check: the user approves it.
- [x] M7 done: commit and push.

## M8 Check
Result: the site passes all checks.

- [x] S8.1 Run Lighthouse. Check: scores are 90 or higher.
- [x] S8.2 Run a link check. Check: no broken links.
- [~] S8.3 (Chrome done; the user tests Safari, Firefox, and a phone) Test in Chrome, Safari, Firefox, and on a real phone. Check: no layout errors.
- [x] S8.4 Scan the repository and its history for sensitive information. Check: none found.
- [ ] M8 done: commit and push.

## M10 HUD: glass section bars and page ruler
Result: sticky glass bars and a percent ruler, before go-live. Spec: `specs/hud.md`.

- [x] S10.0 Write `specs/hud.md`. Check: the user approves.
- [x] S10.1 Glass bars on Academic, Work, About.
- [x] S10.2 Ruler with ticks, view box, readout.
- [x] S10.3 Hover line and click to jump.
- [x] S10.4 Run all checks.
- [x] M10 done: commit and push.

## M10b Ruler modes and long Home
Result: a two-mode ruler with section names, and a Home page with all three sections. Spec: `specs/hud.md` (M10b and Home sections).

- [x] S10.9b Spec approval. Check: the user approves the Home change.
- [x] S10.9 Body components for Academic, Work, About.
- [x] S10.10 Home uses the components.
- [x] S10.5 Ruler hover mode with easing.
- [x] S10.6 Shaded box and percent readout.
- [x] S10.7 Section names with click to jump.
- [x] S10.8 Run all checks.
- [x] M10b done: commit and push.

## M10c Docked names and one page
Result: names that dock and move with the scroll, and a one-page site. Spec: `specs/hud.md` (M10c and One page sections).

- [x] S10.10b Spec approval. Check: the user approves the one-page change and the removal of the three pages.
- [x] S10.11 Letters and the three docked states.
- [x] S10.12 Scroll-linked change with stagger.
- [x] S10.13 Hover blends from the dock to the map.
- [x] S10.14 Run all checks (names).
- [x] S10.15 Header and footer links to the sections.
- [x] S10.16 Remove the three pages; add redirects.
- [x] S10.17 Index Home in full; head and sitemap.
- [x] S10.18 Update docs and run all checks.
- [x] M10c done: commit and push.

## M11 Home pitch and card pages
Result: a Home pitch with a portrait, card pages for Academic and Work, key papers, a publications page, and a new footer. Spec: `specs/home-pitch.md`.

- [x] S11.0 Spec approval. Check: the user approves the spec and answers the five questions.
- [x] S11.1 to S11.11 Build and check (see the spec). The user still has to approve each key paper summary and each example text.
- [x] M11 done: commit and push.

## M9 Deploy
Result: the new site is live. The `/tokens/` test page stays (the user's choice).

- [x] S9.0 Write `specs/deploy.md`. Check: the user approves.
- [x] S9.1 Add the deploy workflow `deploy.yml`. Check: it builds and does not run on `redesign`.
- [x] S9.2 The user reviews the preview and approves it. Check: approval in chat.
- [ ] S9.2b The user approves the replacement of `main`. Check: approval in chat, right before the push.
- [ ] S9.3 Merge to `main`. Set the GitHub Pages source to "GitHub Actions". Check: the live site works.
- [ ] S9.4 Remove the old `docs/` output only after the user approves. Check: the live site still works.
- [x] S9.5 Update `README.md`. Check: it describes the new set-up.
- [ ] M9 done: commit and push.
