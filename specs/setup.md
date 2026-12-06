# Set-up spec (M2)

Status: draft. Waiting for user approval (task S2.1).
Last update: 2026-12-06

## Goal
Make an empty website that builds, shows the design tokens, and deploys to a preview.
It has no real content yet. Content comes in M3 to M6.

## Facts found on this computer and on GitHub
1. Node is v26.8.2. npm is 11.19.1. pnpm is installed.
2. GitHub Pages serves the old site from `main`, folder `/docs`. The build type is "legacy".
3. The site has no custom domain. Its address is https://myominnoo.github.io/.
4. The `redesign` branch has the old site in `00-superseded/`. The root has no website code yet.

## Decisions for the user
| # | Decision | My recommendation |
|---|---|---|
| 1 | Stack | Astro, with plain CSS and a little TypeScript |
| 2 | Package manager | npm (it is already installed with Node) |
| 3 | Search on the site | Pagefind |
| 4 | Analytics | None for now. Add Plausible later if you want it. |
| 5 | Node version | Use the current LTS version in GitHub Actions. Pin it in `.nvmrc`. |

Reasons for the stack:
1. Astro makes plain static HTML. Search engines read it without effort.
2. Content goes in Markdown and data files. You write no R and no JavaScript for content.
3. It has no server and no database. GitHub Pages hosts it for free.
4. Plain CSS and the tokens from `specs/design-tokens.md` give full control of the look.
5. Do not add a CSS framework. The tokens are small.

## Scope
In scope:
1. Astro project in the repository root.
2. `src/styles/tokens.css` from `specs/design-tokens.md`.
3. Fonts: Archivo, Inter, and Geist Mono. Self-host them. Do not load them from a third party.
4. Shared layout: header, navigation, footer.
5. Light and dark themes. Save the choice in the browser. Follow the system setting at first.
6. A test page that shows the tokens (colors, type, buttons, cards).
7. Pagefind search, built after the site.
8. A GitHub Actions workflow that builds the site and deploys it.
9. Keyboard focus styles.

Out of scope (later tasks):
1. Real pages and text (M3 to M6).
2. Sitemap, page descriptions, analytics (M7).
3. Removing the old `docs/` folder (M9).

## Folder plan
```
src/
  layouts/     Base layout
  components/  Header, Footer, ThemeToggle, Card, Button
  pages/       index.astro, plus a temporary tokens page
  styles/      tokens.css, base.css
  data/        profile, publications, projects (added in M3 to M5)
public/
  fonts/       Self-hosted fonts
astro.config.mjs
package.json
.nvmrc
.github/workflows/deploy.yml
```

## Tasks and checks
| Task | Result | Check |
|---|---|---|
| S2.2 | Astro project starts and builds | `npm run build` passes |
| S2.3 | `tokens.css` and self-hosted fonts | A test page shows the right colors and fonts. Font licenses are checked. |
| S2.4 | Header, navigation, footer | They show on every page. A phone shows the menu button. |
| S2.5 | Light and dark themes | Both themes show. The choice stays after a reload. |
| S2.6 | Workflow builds and deploys a preview | The workflow passes. The preview URL shows the test page. |

## Deploy plan
1. The workflow runs on a push to `redesign` and builds the site.
2. It runs `npm ci`, `npm run build`, and the Pagefind index step.
3. It uploads the `dist/` folder as a Pages artifact.
4. A preview deploy needs the repository Pages source set to "GitHub Actions". This changes the live site.
   - The old site is served from `main:/docs` now.
   - If you change the source now, the old site goes offline.
5. So I propose this plan:
   1. In S2.6, the workflow builds and uploads the `dist/` folder as a downloadable build artifact. It does not deploy.
   2. You check the build by downloading it, or by running `npm run preview` on this computer.
   3. In M9, you change the Pages source to "GitHub Actions" and we deploy.
6. Only you can change the Pages setting. I will give you the exact steps in M9.

## Risks
| Risk | Control |
|---|---|
| The live site goes offline | Do not change the Pages source before M9 |
| A font license does not allow self-hosting | Check each license in S2.3 before you add the file |
| Node 26 is too new for some packages | Pin the Node LTS version in `.nvmrc` and in the workflow. Test locally. |
| Sensitive data enters the build | Keep the `jobs` directory out of the project. Check staged files before each commit. |

## Acceptance checks for this spec
1. `npm run build` passes on this computer.
2. The test page shows the tokens in both themes.
3. The page works at 375px, 768px, and 1280px with no horizontal scroll.
4. The workflow passes on GitHub.
5. The old site on `main` is unchanged.

## Questions for the user
1. Do you approve Astro, npm, and Pagefind?
2. Do you accept "no analytics for now"?
3. Do you accept that the preview is a downloadable build, and that the live deploy waits for M9?
