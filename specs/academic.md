# Academic page spec (M4)

Status: approved by the user on 2026-12-06, with the answers below.
Text source: `specs/content.md` (Academic section). Style source: `specs/design-tokens.md`.
Path: `/academic/`.

## Goal
Make the Academic page. It states the research ideas, lists the papers, and describes teaching and review work.
The page must stay calm and factual. It must not sound like a pitch.

## Page content
Use the Academic text in `specs/content.md` word for word.

| Part | Content |
|---|---|
| Section label | `01 / Academic` |
| Heading (H1) | Research |
| Opening paragraph | "A good health tool does not help if people cannot use it. ..." |
| Themes | Infection and care. Equity. Methods. Each has a short paragraph. |
| Publications | A list of papers from the data file. See below. |
| Teaching and mentoring | One paragraph. |
| Editing and review | One paragraph. |
| CV | A placeholder for now: "The CV will be added soon." The user supplies the file later. |

## Layout
Phone first. Values come from `specs/design-tokens.md`.

1. **Section label row.** Same as the Home page, with a hairline under it.
2. **Hero block.** H1 "Research" and the opening paragraph. The paragraph uses Inter 18px, `--muted`, and a 576px maximum width.
3. **Themes.** Three cells on a hairline grid (1px gap, `--line` background).
   - Phone: 1 column. From 768px: 3 columns.
   - Each cell has an index chip (`01`, `02`, `03`, same outline style as the Home page), a title, and a paragraph.
   - Titles use Archivo 30px, weight 620. Cells are not links.
4. **Detail sections.** Publications, Teaching and mentoring, Editing and review, CV.
   - Each section has a hairline above it.
   - Phone: the heading sits above the content.
   - From 768px: two columns. The heading takes the left third. The content takes the right two thirds.
   - Section headings (H2) use Archivo 30px, weight 620. They do not use the 60px size.
5. **Spacing.** Block padding is 24px by 56px on phone and 40px by 80px from 768px.

## Publication list
### Data
Create `src/data/publications.json`. Each paper has:
- `title`
- `journal`
- `year`
- `doi` (a DOI, without the web address)
- `firstAuthor` (true or false)

The data file holds public information only. It has no author lists and no metrics.

### Source
1. Use public records only: the ORCID public record and the published DOI pages.
2. Do not copy the list from the confidential `jobs` repository.
3. The user reviews the list before it is used. The user can remove any paper.

### Display
1. Two groups: "First-authored" and "Co-authored". Each group is newest first.
2. Each row has the year (mono label), the title as a link to `https://doi.org/<doi>`, and the journal (`--muted`).
3. Links open in the same tab. They show the focus ring and an underline on hover.
4. The page shows no citation counts, no h-index, and no totals. This follows the voice rules (no numbers).
   The Publications section opens with one line that hints at the range of the work: "Papers, a book chapter, and other writing, with links to the sources." 
5. If a paper has no DOI, the title is plain text.

## Teaching, review, and CV
1. Teaching and mentoring and Editing and review are short paragraphs from `specs/content.md`.
2. The CV link points to a file in `public/`, for example `public/files/myominnoo-cv.pdf`.
3. The CV file must have no home address and no phone number. The user supplies and approves it.
4. Until the file exists, the CV section shows the muted text "The CV will be added soon." It has no link. The build must not fail.
5. When the file exists, the section shows a link with the text "Download the CV (PDF)" and the file size.

## Print style sheet
1. Hide the header, footer, theme toggle, and card hover effects when printing.
2. Print in the light theme: dark text on a white background.
3. Show the web address after each link in the publication list.
4. Avoid a page break inside one publication row or one theme cell.
5. The printed page has the title "Myo Minn Oo | Research" in the browser header.

## Page head
1. Title: `Research | Myo Minn Oo`
2. Description: `Research on infection, equity, and how care reaches people. Papers, teaching, and review work.`

## Scope
In scope:
1. The page `src/pages/academic.astro`.
2. The data file `src/data/publications.json`.
3. A `ThemeCell` component and a `PublicationList` component in `src/components/`.
4. Print styles.
5. The CV link, when the user supplies a file.

Out of scope:
1. A photo or portrait.
2. Grants, awards, and talks lists. We can add them later if you want them.
3. Citation counts and a search box for papers.
4. Any private information from the `jobs` repository.

## Acceptance checks
1. `npm run build` passes, with and without the CV file.
2. The text matches `specs/content.md` word for word.
3. The page shows correctly at 375px, 768px, and 1280px, with no horizontal scroll.
4. Both themes show correctly. Text keeps at least 4.5:1 contrast. Do not use `--faint` for text.
5. Keyboard: Tab reaches every link in order. The focus ring shows on each.
6. The page has one H1. Section headings are H2. The theme titles are H3.
7. Every paper with a DOI links to `https://doi.org/<doi>`. A link check shows no broken links.
8. The print preview is clean: no header, no footer, and web addresses shown.
9. The Home page "Academic" card now opens this page, not a 404 page.
10. No private data is in the page, the data file, or the commit.

## Tasks
| Task | Result | Check |
|---|---|---|
| S4.2 | `publications.json` from public records | Each paper has a DOI link. The user approves the list. |
| S4.3 | Page, themes, publications, teaching, review | Acceptance checks 1 to 7 and 9 |
| S4.4 | CV link | The link opens the CV. The user approves the file. |
| S4.5 | Print style sheet | Acceptance check 8 |

## Answers from the user (2026-12-06)
1. **Source:** the user approved reading the public ORCID record (https://orcid.org/0000-0003-4089-016X). The user also gave the Google Scholar profile (https://scholar.google.ca/citations?user=IWzz0rUAAAAJ&hl=en) as a second public source.
2. **Grouping:** "First-authored" first, then "Co-authored".
3. **CV file:** the user will provide it later. Use the placeholder text for now.
4. **Counts:** no counts. Only a hint that the user has published and written. See the opening line of the Publications section.
5. The user approved the rest of the spec.
