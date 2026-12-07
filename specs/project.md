# Project spec

Status: draft. The user has not approved Phase 0.
Last update: 2026-12-06

## Goal
Make a new resume website for Myo Minn Oo.
1. Do not use R, Quarto, or renv to build it.
2. Use the visual style of https://getartcraft.com/apps. Copy the style only.
3. The website has two equal parts: Academic and Work.
4. The Work part is quiet. It states facts and results only.
   - Write each project as problem, method, result.
   - Use facts and numbers. Do not use adjectives that praise.
   - Do not use buttons, pop-ups, booking widgets, prices, or testimonials.
   - Use one contact email link.

## Defaults (the user can change them)
- Stack: Astro, with Pagefind for search on the site.
- Section names: "Academic" and "Work".
- Analytics: Plausible, or none.
- Archive folder: `00-superseded` (deleted on 2026-12-06; the old files are in the Git history and in the backup bundle).
- Host: GitHub Pages, deployed with GitHub Actions.
- Domain: `myominnoo.github.io`.

## Sources of content
- Allowed: public knowledge and the user's CV.
- Not allowed without approval for each item: the `jobs` directory. See `AGENTS.md`.
- Old website content: do not use it, unless the user asks.
- Old assets (photo, favicon, CV): copy from `00-superseded/` only when the user approves.

## Pages
| Page | Path | Content |
|---|---|---|
| Home | `/` | Name, one plain sentence, two equal links: Academic and Work |
| Academic | `/#academic` (a section of Home) | Research focus, publications, grants, teaching, talks, CV download |
| Work | `/#work` (a section of Home) | Problems solved, selected projects, methods and tools, contact line |
| About | `/#about` (a section of Home) | Short biography, and a Contact section with one email link |

## Data files
Keep all facts in data files (YAML or JSON). Pages read from them.
- `profile`: name, role, contact email
- `publications`
- `projects`
- `cv`

## Risks
- **Downtime:** Work on the `redesign` branch. Keep `main` unchanged until the user approves the merge.
- **Copying the reference site:** Copy the style only. Do not copy text, images, logos, or brand names.
- **Old links break:** No redirects are planned. Old links show a 404 page.
- **Sensitive data leaks:** Follow the `jobs` directory rules in `AGENTS.md`. Check staged files before each commit.
- **Missing content:** The site depends on the facts that the user gives.

## Open decisions
1. Analytics: Plausible, Google Analytics, or none.
2. Custom domain: yes or no.
3. Path of the newest CV file.
4. Section names: confirm "Academic" and "Work".
5. Approval of the stack (Astro).

## Done checks for the whole project
1. All pages in the table exist and work on phone, tablet, and desktop.
2. Lighthouse scores are 90 or higher for speed, accessibility, and SEO.
3. The link check passes. Search works. The sitemap lists all pages.
4. No sensitive information is in the repository or in its history.
5. The user approves the preview before the merge to `main`.
