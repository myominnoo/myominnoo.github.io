# Deploy spec (M9)

Status: approved by the user on 2026-12-06 with "use defaults". Defaults: redirects for five old addresses (yes), keep `redesign` (yes), force-push to `main` approved in principle (I ask again right before it), I change the Pages source with `gh` at go-live (after a final yes), go live without the CV file. The four publication records must be decided before go-live.
Goal: the new site goes live at https://myominnoo.github.io/ with no long gap, and the old CV leaves the live site.

## Decision from the user (2026-12-06)
Keep the `/tokens/` test page. It stays `noindex`, out of the sitemap, and without analytics. M9 does not remove it.

## Facts now
1. GitHub Pages serves the old site from `main`, folder `/docs` (legacy build). The repository is public.
2. `redesign` holds the new site. Its history was rewritten on 2026-12-06. `main` still has the old history, the old CV, and the old author address. The two branches share no commit IDs, so they cannot merge in the normal way.
3. The workflow `.github/workflows/build.yml` builds the site. It does not deploy.
4. A backup bundle of the old history is at `~/myominnoo.github.io-before-rewrite-2026-12-06.bundle`.

## Before M9 starts (gates)
| Gate | State |
|---|---|
| S8.3: tests in Safari, Firefox, and a phone | The user does them |
| The public CV file at `public/files/myominnoo-cv.pdf` (no address, no phone) | Not supplied. The page shows "The CV will be added soon." The user may go live without it. |
| The four doubtful publication records (Malaysia ×2, Vipassana, parents' vaccination) | The user says keep or remove for each |
| Final scan for sensitive data (repeat S8.4 on the final branch) | I do it |

## Plan
### S9.1 Add the deploy workflow
1. A new workflow `.github/workflows/deploy.yml`. It runs on a push to `main` and on manual start.
2. It builds with the same steps as `build.yml`, then uploads the Pages artifact and deploys with the official GitHub actions (`upload-pages-artifact`, `deploy-pages`).
3. Permissions: `contents: read`, `pages: write`, `id-token: write`. Nothing else.
4. `build.yml` keeps its job for `redesign` and pull requests. It does not deploy.
5. It needs no secret. It uses the built-in token only.

### S9.2 The user reviews the preview
1. The user runs `npm run build && npm run preview` and reads every page, or downloads the `site` file from the last build.
2. Approval in chat: "approve the preview".

### S9.3 Go live (needs a separate approval in chat for each step)
Order, to keep the gap short:
1. **Switch the Pages source** from "branch `main`, `/docs`" to "GitHub Actions". The old site stays up until the first deploy replaces it. (I change this setting only with your approval; you can also do it in the repository Settings.)
2. **Replace `main` with the clean `redesign` branch.** This is a force-push to `main`. It cannot be undone on GitHub, except from the backup bundle. The push starts the deploy workflow.
3. **Watch the deploy** (`gh run watch`). The new site shows in about one minute. A short gap is possible between steps 1 and 2.
4. **Check the live site** (see the checks below).

### S9.4 Old files
1. After replacement, `main` has no root `docs/` folder, so the old live CV is gone. The `00-superseded/` archive stays. Its old pages have no CV file now.
2. The old pages and their web addresses stop working (see the first question).
3. The `redesign` branch: keep it, or delete it after go-live (second question).

### S9.5 README
Write a new `README.md`: what the site is, how to build it (`npm run build`), the folders, the spec and task files, and the deploy flow. It has no private data.

## Rollback
1. If the new site fails after go-live, fix forward by pushing to `main`. The deploy runs again.
2. For a full rollback: restore the old history from the backup bundle, set the Pages source back to "branch `main`, `/docs`". This brings back the old CV, so I advise against it unless the new site is badly broken.

## Checks after go-live
1. `https://myominnoo.github.io/` shows the new Home page with the Academic, Work, and About sections. The header buttons jump to them. Search works.
2. A wrong address shows the new 404 page.
3. `/sitemap-index.xml` and `/robots.txt` load. `/og.png` loads.
4. The old CV address `/assets/docs/cv_full.pdf` returns 404.
5. The Google Analytics tag is on Home, and not on `/search/`, `/tokens/`, or the 404 page.
6. A search for "tuberculosis" finds Academic.
7. The page source has no plain email address, no phone number, and no street address.
8. The deploy workflow shows a green run.

## Out of scope
A custom domain, redirects (unless approved below), the CV file, a Notes page.

## Open questions for the user
1. **Old web addresses.** Old pages (such as `/about.html`, `/blog/`, `/projects/`) will return 404. Links on other sites will break. Do you want small redirect pages for the main old addresses? Example: `/about.html` to `/about/`, `/projects/` to `/work/`, `/blog/` and `/contact.html` to Home or About. GitHub Pages has no server redirects, so these are small pages with a refresh tag. I recommend yes for the five main ones.
2. **The `redesign` branch** after go-live: keep it, or delete it? I recommend keep it for a while.
3. **Replace `main`.** Do you approve the force-push to `main` at go-live? I will ask again right before I do it.
4. **Pages source.** Do you want me to change it with the `gh` tool, or do you prefer to change it yourself in Settings?
5. **CV and records.** Go live without the CV file and decide the four records first, or wait?


## CV path (added 2026-12-06)
The path `/cv/` belongs to the separate repository `myominnoo/cv`, which has its own Pages site. The CV file is at `/files/myominnoo-cv.pdf` for that reason.
