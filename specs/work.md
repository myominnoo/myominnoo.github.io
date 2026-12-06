# Work page spec (M5)

Status: approved by the user on 2026-12-06. The user accepted all four answers: the six candidates as a start, the "write to me" link, titles that link to public pages, and a text-only page.
Text source: `specs/content.md` (Work section). Style source: `specs/design-tokens.md`.
Path: `/work/`.

## Goal
Make the Work page. It explains how I work with organizations and communities, and it shows a few short examples.
The page must stay quiet. It must not sound like a pitch or a sale.

## Page content
Use the Work text in `specs/content.md` word for word.

| Part | Content |
|---|---|
| Section label | `02 / Work` |
| Heading (H1) | Work |
| Opening paragraph | "Many organizations hold more data than they can use. ..." |
| Areas | Research direction. Data and tools. Partnership and capacity. Each has a short paragraph. |
| How I work | Four short lines (list). |
| Examples | A few short examples. Each has Problem, Method, and Result. |
| Closing line | "For questions about working together, write to me." The words "write to me" link to `/contact/`. |

## Rules for this page
1. No buttons, no pop-ups, no booking widgets, no prices, no offers, and no testimonials.
2. No client names. No numbers that describe the work. No private details.
3. Each example uses facts that are public or that the user approved one by one.
4. Write each example in plain words. Do not praise the work.

## Layout
Phone first. Values come from `specs/design-tokens.md`. The page follows the Academic page.

1. **Section label row.** Same as the other pages, with a hairline under it.
2. **Hero block.** H1 "Work" and the opening paragraph (Inter 18px, `--muted`, 576px maximum width).
3. **Areas.** Three cells on a hairline grid. Reuse the `ThemeCell` component.
   - Phone: 1 column. From 768px: 3 columns.
   - Each cell has an index chip (`01`, `02`, `03`), a title (H3), and a paragraph.
   - A hidden H2 "Areas of work" comes before the grid, so the heading order is correct.
4. **How I work.** A detail section. The H2 is "How I work". The four lines are a plain list with a hairline between lines.
5. **Examples.** A detail section. The H2 is "Examples". Each example is one row:
   - Title (Inter 16px, `--ink`). It links to a public source if the user approves a link.
   - Three short lines, each with a mono label: `Problem`, `Method`, `Result`.
   - A hairline between examples. No images.
6. **Detail sections.** Phone: the heading sits above the content. From 768px: two columns (heading 1/3, content 2/3), as on the Academic page.
7. **Closing line.** A short paragraph at the end of the page, in `--muted`. The link has an underline and the focus ring.
8. **Spacing.** Block padding is 24px by 56px on phone and 40px by 80px from 768px.

## Data file
Create `src/data/examples.json`. Each example has:
- `title`
- `problem`
- `method`
- `result`
- `url` (optional; a public page about the work)

The data file holds only approved items. Each text is one or two short sentences.

## Candidate examples (to be approved one by one)
These candidates come from public sources only: the old website's project pages and published papers.
I do not propose any item from the confidential `jobs` repository without the user's approval. The user decides each item.

| # | Candidate | Public source |
|---|---|---|
| 1 | A dashboard to monitor a malaria health facility survey | Old website project |
| 2 | An automated data pipeline for lab test results | Old website project |
| 3 | A dashboard to monitor a cohort study | Old website project |
| 4 | A dashboard to monitor a clinical trial | Old website project |
| 5 | Estimating child mortality from survey data, and an R package for it | Old website project and the CRAN package page |
| 6 | A review of HIV risk assessment tools | The published paper (eClinicalMedicine, 2025) |

Rules for each approved example:
1. Name no client, funder, or person.
2. State the problem, the method, and the result in plain words.
3. State what the evidence can and cannot show.
4. Add a link only if a public page exists and the user approves it.

If the user approves none, the Examples section is hidden. The build must not fail.

## Page head
1. Title: `Work | Myo Minn Oo`
2. Description: `Applied research and data work with organizations and communities. How I work, and what I have done.`

## Scope
In scope:
1. The page `src/pages/work.astro`.
2. The data file `src/data/examples.json`.
3. An `ExampleList` component in `src/components/`.
4. Reuse of `ThemeCell` and the print styles.

Out of scope:
1. Client lists, logos, and case studies with names.
2. Prices, packages, forms, and booking.
3. Images of dashboards. We can add them later if you want.
4. The Contact page. M6 builds it.

## Acceptance checks
1. `npm run build` passes, with and without examples.
2. The text matches `specs/content.md` word for word.
3. The page shows correctly at 375px, 768px, and 1280px, with no horizontal scroll.
4. Both themes show correctly. Text keeps at least 4.5:1 contrast. Do not use `--faint` for text.
5. Keyboard: Tab reaches every link in order. The focus ring shows on each.
6. The page has one H1. Section headings are H2. Area titles are H3. No heading level is skipped.
7. The page has no button, no form, no price, and no testimonial.
8. The print preview is clean.
9. The Home page "Work" card opens this page, not a 404 page.
10. No private data is in the page, the data file, or the commit. Each example is approved by the user.

## Tasks
| Task | Result | Check |
|---|---|---|
| S5.2 | `examples.json` with the candidates as drafts | Each draft has a problem, a method, and a result. No private data. |
| S5.3 | The user approves or removes each example | The user approves each example in chat. Record only approved examples. |
| S5.4 | The Work page | Acceptance checks 1 to 10 |

## Open questions for the user
1. **Candidates.** Do you accept these six candidates as a start? You may remove any. You may also name others from public sources. In S5.2 I draft the text for the ones you keep, and in S5.3 you approve each one.
2. **Closing line.** Do you accept the link "write to me" to the Contact page? The email address will be on that page only.
3. **Links.** For each approved example, should the title link to a public page (for example, the paper or the package)?
4. **No images.** Do you accept a text-only page for now?

## Groups and ranking (added 2026-12-06 at the user's request)
Examples sit in three groups: **Academic research**, **Data products**, **Others**.
The data file lists examples in rank order. The page keeps that order inside each group. The page does not show the rank.
Ranking rule, in this order (the user's words: real use by real people, public health benefit, reach and maturity, own interest):
1. Real use by real people.
2. Public health benefit.
3. Reach and maturity.
4. The user's own interest.
Each rule breaks ties in the rule before it. I judge each rule from public facts. The user confirms the order.
The data file has a `group` field for each example.

### New items (approved by the user on 2026-12-06; now in the data file)
The user asked that Pelican Down, the drug checking app, and mStats rank first in their groups.
| # | Group | Item | Public source | Draft note |
|---|---|---|---|---|
| 7 | Data products | A drug checking service app for a local health organization | A private repository. No link. | No client name. The user did not answer how to name it. Default: no name. |
| 8 | Data products | mStats, an R package with Stata-style commands | https://myominnoo.github.io/mStats/ | The package says it is a hobby project built with AI. State this. |
| 9 | Data products | mongoliteExtra, a helper R package for mongolite | https://github.com/myominnoo/mongoliteExtra | The repository is early. It has no documentation yet. |
| 10 | Others | Pelican Down, a download manager | https://github.com/myominnoo/pelican-down | Not health work. A personal software project. |
