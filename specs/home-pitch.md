# Home pitch and card pages spec (M11)

Status: approved by the user on 2026-12-06, with all recommendations. Built in M11.
The user approved the plan and all recommendations on 2026-12-06: pages (not dialogs) for cards; the draft pitch; the About section removed; four Work examples; six key papers; build before go-live.
Style source: the reference page https://getartcraft.com/apps. Copy style only. Do not copy its text, images, logos, or brand names.
Text rules: ASD-STE100. Use only the wording in the user's register of confirmed facts. Name no employer, client, funder amount, or private detail unless the user approves that item.

## Goal
1. Home answers two questions fast: who I am, and what I can do for you. It does this with a pitch that does not sound like a pitch.
2. Below the pitch, Home shows two sections, Academic and Work. Each has three cards. Each card opens its own page with details.
3. All publications have their own page. Home and the Academic section show six key papers.

## Site map
| Path | Content |
|---|---|
| `/` | Hero, pitch, Academic cards, Work cards, Principles, Contact |
| `/academic/infection-and-care/` | Card page 01 |
| `/academic/equity/` | Card page 02 |
| `/academic/methods/` | Card page 03 |
| `/work/research-direction/` | Card page 01 |
| `/work/data-and-tools/` | Card page 02 |
| `/work/partnership-and-capacity/` | Card page 03 |
| `/publications/` | All papers (data file `publications.json`) |
| `/search/`, `/tokens/`, 404 | As now |

`/academic/`, `/work/`, and `/about/` stay redirects to the Home sections. The user's earlier "one page" decision changes: Home keeps the overview, and detail goes to card pages.

## Hero (text left, portrait right)
1. Wide screen: two columns. Text takes about 60%. The portrait takes about 40%.
2. Phone and tablet: one column. The portrait goes below the text.
3. Text: name (H1), tagline, pitch, facts row.
4. Portrait: the existing file. Crop to 4:5. A hairline frame. A small mono label on the bottom edge: `Winnipeg, MB`. No shadow. Square corners.
5. Facts row (one line of mono labels): `MBBS, PhD`, `Burmese, Lisu, English`, `Winnipeg, MB`. This replaces the old Background section.

### Draft pitch
> I am an epidemiologist and a medical doctor. I help health teams and Indigenous-led organizations turn data into evidence that people can trust and use.

Under the pitch, three short lines (each a mono label with one sentence): `Research`, `Data`, `Partnership`. They match the three Work cards. The three lines link to the Work cards.
The old intro paragraph (free time, AI) moves to Principles. The user may cut it.

## Card component
Reference behavior, in our own style:
1. A grid with hairline gaps. 1 column on a phone, 2 columns from 640px, 3 columns from 1024px.
2. Each card is one link. It holds: an index chip (`01`), a category label, a title, two lines of text, small tags, and a last line `Open page ↗` (our own words).
3. Hover and keyboard focus:
   - A 2px accent bar grows from the left edge along the top in 0.3 seconds.
   - The title and the last line change to `--accent-ink`. The arrow moves 2px right and up in 0.15 seconds.
   - No picture zoom, because cards have no picture. We may add a picture later.
4. Reduced motion: no movement. The colors still change.
5. Touch screens: no hover; the whole card is the tap target (44px minimum).
6. A card page has a back link to its Home section, a bar, an H1, and the content blocks below. The ruler and the glass bars work on card pages too.

## Academic cards
| # | Card | Page content (source: `specs/content.md`, the register, and the paper abstracts) |
|---|---|---|
| 01 | Infection and care | The question (where people leave care). The path: HIV clinic, then tuberculosis in migrants, then HPV and HIV prevention. Key papers. |
| 02 | Equity | Who meets barriers (the groups in `content.md`). How I describe barriers. Key papers. |
| 03 | Methods | Epidemiologic methods, evidence synthesis, reproducible code. The decision to treat the border closure as an effect modifier (from the PhD). Key papers. |

The Academic section on Home also shows: the six key papers (see below), a `Publications` link to `/publications/`, Teaching and mentoring, Editing and review, and the CV.

## Work cards
| # | Card | Page content |
|---|---|---|
| 01 | Research direction | Text from `content.md`. Example: the 2026–27 alternative federal budget for First Nations in Manitoba. I led most sections and the production of the report. |
| 02 | Data and tools | Text from `content.md`. Tools line: R, Stata, SQL, Git. Example: the national health facility survey in Papua New Guinea: I directed the fieldwork to completion and built the monitoring dashboard. The ten current examples move here. |
| 03 | Partnership and capacity | Text from `content.md`, with OCAP® and community direction. Example: the records and tracing system for HIV and tuberculosis clients: more than 35,000 clients. |

The fourth approved example, the HPV study in Nairobi, goes to the Academic card 01 page. It uses this wording: "I led the epidemiology. About 1,000 people were screened and 608 enrolled at the time of my last presentation."
Each example keeps the form: Problem, Method, Result. No client names. The user approves the final text of each example.

## Key papers (six)
1. HIV risk assessment tools: systematic review and meta-analysis (eClinicalMedicine, 2025).
2. Stigma and social support among Myanmar migrants with tuberculosis (J Racial Ethn Health Disparities, 2022).
3. Treatment success among Myanmar migrants with tuberculosis (Int J Tuberc Lung Dis, 2022).
4. Quality of life among Myanmar migrants with tuberculosis (BMC Infect Dis, 2021).
5. A paper checklist for equitable access to long-acting injectable HIV treatment (JAMMI, 2025).
6. Tissue-resident T cells in the cervix (Am J Reprod Immunol, 2026).

Each key paper has a 2-line summary in plain words, a link to the paper, and a role label (`First author` or `Co-author`). I draft each summary from the paper abstract. The user approves each. I do not state a result that I have not read in the abstract.
Rule: never call the long-acting injectable study "PrEP". It studied treatment.

## Principles section (replaces About, How I work, What I believe, Background)
1. One section with two short lists: `How I work` (four lines) and `What I believe` (four lines). Text: unchanged from `content.md`.
2. A short path timeline (five lines, years and roles, no employer names), if the user approves it.
3. The old About story paragraphs are removed. The hero holds the short version.

## Contact section
1. Lead line: "For research, review, or collaboration, write to me."
2. Quick guide (three lines, in plain words):
   - Subject line: `[Collaboration | Review | Data work] short title`.
   - Line 1 of the message: who you are.
   - Line 2: the idea or project. Line 3: what you need, and by when.
3. The email link is built by script. It adds the subject start and a three-line body template. The address stays out of the HTML text.
4. The text `Winnipeg, MB` stays.

## Footer
Four columns list every section and sub-page, with links:
1. Academic: Infection and care, Equity, Methods, Publications, Teaching and mentoring, Editing and review, CV.
2. Work: Research direction, Data and tools, Partnership and capacity.
3. Principles, Contact.
4. Search.
Under the columns: the copyright line and the analytics line, as now. Phone: one column.

## Other effects
1. **Header buttons.** Academic goes to `/#academic`. Work goes to `/#work`. About is replaced by `Principles`. Search stays.
2. **Ruler names.** Each section and card page that has a section name uses `data-ruler`. Home names: Academic, Work, Principles, Contact. Card pages show their own section names.
3. **Search.** Pagefind indexes Home, card pages, and `/publications/`. Each result opens its own page.
4. **Sitemap.** Lists Home, the six card pages, `/publications/`, and `/search/`.
5. **Redirects.** `/about/` and `/about.html` go to `/#principles`. `/contact.html` goes to `/#contact`.
6. **Print.** Cards print as a plain list.

## Acceptance checks
1. `npm run build` passes.
2. Home hero shows text left and portrait right at 1280px, and one column at 375px. No horizontal scroll.
3. Each card opens its page. The hover and focus states work. The card is reachable by keyboard.
4. Both themes: text keeps 4.5:1 contrast. Do not use `--faint` for text.
5. One H1 on each page. No skipped heading level. No duplicate ID on a page.
6. The register's confirmed wording is followed. No employer, client, or amount appears.
7. `/publications/` lists every paper once. The key papers show a summary.
8. The footer lists all sections and sub-pages. Every link works.
9. The contact link opens a mail window with the subject start and the template body.
10. Pagefind returns each result once. Lighthouse is 90 or more on every page.
11. The sensitive-data check passes before each commit.

## Tasks
| Task | Result | Check |
|---|---|---|
| S11.1 | Hero with portrait, pitch, facts row | Check 2 |
| S11.2 | Card component with the hover | Check 3 |
| S11.3 | Card page template; three Academic card pages | Checks 3, 5 |
| S11.4 | Three Work card pages with the approved examples | Check 6 |
| S11.5 | Draft key paper summaries; the user approves each | Check 7 |
| S11.6 | Key papers on Home; `/publications/` | Check 7 |
| S11.7 | Principles section replaces About | Check 5 |
| S11.8 | Contact guide and mail template | Check 9 |
| S11.9 | New footer | Check 8 |
| S11.10 | Header, ruler names, search, sitemap, redirects | Check 10 |
| S11.11 | Run all checks | Checks 1 to 11 |

## Open questions for the user
1. Pitch: do you accept the draft? You may change a word.
2. Facts row: do you accept `MBBS, PhD`, `Burmese, Lisu, English`, `Winnipeg, MB`?
3. The path timeline in Principles: include it (my recommendation) or skip it?
4. The old intro line about free time and AI: keep it in Principles, or cut it?
5. Header button: `Principles` in place of `About`. Do you accept this name?

## Page flow (added 2026-12-06, approved by the user)
1. The CV link is in the hero, in Contact, and in the footer. The separate CV bar is removed.
2. Academic has 4 bars: Academic, Key papers, Teaching and review and funding, Presentations and training.
3. Work has 2 bars: Work (with the three cards) and Work experience. Work experience lists the roles with years, the organization, and the place. It has no bullet lines.
