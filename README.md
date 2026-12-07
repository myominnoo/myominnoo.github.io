# myominnoo.github.io

The personal website of Myo Minn Oo. It has two parts: Academic and Work.
Live address: https://myominnoo.github.io/

## Tools
- Astro builds static pages.
- Pagefind makes the search index.
- Plain CSS with design tokens. Fonts are self-hosted.
- Node 22 (see `.nvmrc`) and npm.

## Commands
| Command | Result |
|---|---|
| `npm ci` | Install the packages. |
| `npm run dev` | Start a local server for work. Search does not work in this mode. |
| `npm run build` | Build the site into `dist/` and make the search index. |
| `npm run preview` | Show the built site at http://localhost:4321/. |

## Folders
| Folder | Content |
|---|---|
| `src/pages/` | The pages: Home, six card pages under `/academic/` and `/work/`, `/publications/`, Search, 404, and a design test page at `/tokens/`. |
| `src/components/` | Header, footer, and parts of pages. |
| `src/data/` | Facts as data files: profile, publications, and examples. |
| `src/styles/` | Design tokens and base styles. |
| `public/` | Files that go to the site as they are: icons, `robots.txt`, the social image, redirect files, and the CV at `files/myominnoo-cv.pdf`. |
| `specs/` | The approved specs for each part of the site. |
| `docs/` | `design-system.md`: how to match this style in another repository. |
| `00-superseded/` | The old website (Quarto and R). It is an archive. Do not change it. |

## Work flow
- `AGENTS.md` has the rules for people and AI helpers. `TASKS.md` has the task list and the handoff note.
- Work on the `redesign` branch. A push builds the site and checks it. It does not publish.
- A push to `main` publishes the site with `.github/workflows/deploy.yml` (GitHub Pages, source "GitHub Actions").

## Notes
- To reuse the look in another repository, read `docs/design-system.md`.
- The site uses Google Analytics on the public pages. See the footer.
- The email address is not in the page text. A small script builds the link.
- Old web addresses (`/about.html`, `/contact.html`, `/projects/`, `/blog/`, `/r-shiny/`) send visitors to the matching section of the Home page. `/about/` goes to `#principles`.
