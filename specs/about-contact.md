# About and Contact pages spec (M6)

Status: approved by the user on 2026-12-06, with the answers at the end of this file. One point stays open: the way to write on the Contact page.
Text source: `specs/content.md` (About and Contact sections). Style source: `specs/design-tokens.md`.
Paths: `/about/` and `/contact/`.

## Goal
Make two short pages. About tells the path in plain words. Contact gives one way to write to me.
Both pages stay calm. They do not sound like a pitch.

## About page
Use the About text in `specs/content.md` word for word.

| Part | Content |
|---|---|
| Section label | `03 / About` |
| Heading (H1) | About |
| Story | Three short paragraphs: the clinic, the path, and Winnipeg. |
| What I believe | Four lines (list). |
| Background | One short paragraph: training and languages. |

### Layout
Phone first. It follows the Academic and Work pages.
1. **Section label row,** with a hairline under it.
2. **Hero block.** H1 "About". The first paragraph uses Inter 18px, `--muted`, 576px maximum width. The next two paragraphs use Inter 16px, `--muted`, and the same width.
3. **What I believe.** A detail section. H2 "What I believe". Four lines in a plain list, with a hairline between lines (same style as "How I work").
4. **Background.** A detail section. H2 "Background". One paragraph.
5. **Detail sections.** Phone: heading above content. From 768px: two columns (1/3 and 2/3).
6. No photo. No timeline. No list of employers.

### Rules
1. Use only the six items the user approved from the confidential source (see `specs/content.md`).
2. Do not add dates, employers, institutions, numbers, or names that are not in the approved text.
3. Do not add the Lisu background as an identity statement. The text names the Lisu language only.

## Contact page
Use the Contact text in `specs/content.md` word for word.

| Part | Content |
|---|---|
| Section label | `04 / Contact` |
| Heading (H1) | Contact |
| Opening line | "For research, review, or collaboration, write to me." |
| Email | One email link (see below). |
| Location | Winnipeg, Canada |

### Email
1. The page has one email link. The link text is the address.
2. No form. No booking widget. No phone number. No street address.
3. The email is on this page only. It is not in the footer, the header, or other pages.
4. The page does not put the address in plain text in the HTML. See open question 1.

### Layout
1. Section label row, hero block with H1 and the opening line, then the email link and the location as a short block.
2. The link uses an underline and the focus ring. It is large enough to tap on a phone (44px height).
3. Keep the page short. It has no detail sections.

## Page head
| Page | Title | Description |
|---|---|---|
| About | `About | Myo Minn Oo` | `Epidemiologist and medical doctor. How I came to this work, and what I believe.` |
| Contact | `Contact | Myo Minn Oo` | `For research, review, or collaboration, write to me.` |

## Header, footer, and links
1. The header already links to About and Contact.
2. The Work page link "write to me" opens `/contact/`.
3. The 404 page is built in M7 or M8. It is out of scope here.

## Scope
In scope:
1. `src/pages/about.astro` and `src/pages/contact.astro`.
2. Reuse of existing styles and print styles.

Out of scope:
1. A photo, a CV timeline, a list of employers, and a list of grants.
2. A contact form, a map, social links, and a phone number.
3. The 404 page and the search page.

## Acceptance checks
1. `npm run build` passes.
2. The text matches `specs/content.md` word for word.
3. Both pages show correctly at 375px, 768px, and 1280px, with no horizontal scroll.
4. Both themes show correctly. Text keeps at least 4.5:1 contrast. Do not use `--faint` for text.
5. Keyboard: Tab reaches every link in order. The focus ring shows on each.
6. Each page has one H1. Section headings are H2. No heading level is skipped.
7. The email link opens a new message to the right address. It appears on the Contact page only.
8. The page has no form, no button that sells, no phone number, and no street address.
9. The header "About" and "Contact" links, and the Work page "write to me" link, open these pages.
10. The print preview is clean.
11. No private data is in the pages or the commit.

## Tasks
| Task | Result | Check |
|---|---|---|
| S6.2 | The About page | Acceptance checks 1 to 6, 8 to 11 |
| S6.3 | The Contact page | Acceptance checks 1 to 11 |

## Open questions for the user
1. **Email protection.** Public email addresses attract spam. Which do you want?
   - **A. Plain link (`mailto:`).** Simple. It works without scripts. Spam bots can read it.
   - **B. Address built by a script.** Bots that do not run scripts cannot read it. A visitor without scripts sees no address. This is my recommendation only if you worry about spam.
2. **Which address.** Which email address goes on the page? Give it in chat. I do not take it from the repository or the jobs directory.
3. **Numbering.** Do you accept the labels `03 / About` and `04 / Contact`? The header order is Academic, Work, About, Contact.
4. **Background paragraph.** The approved text says "Medicine and PhD, in Myanmar and Thailand." Do you accept it as it stands, with no institution names?

## Answers from the user (2026-12-06)
1. **Email protection:** reduce spam. Do not put a plain address in the HTML.
2. **Address:** the user gave no email address. The user wrote "no address, just Winnipeg, MB". The Contact page shows the location "Winnipeg, MB". The way to write is open. I ask the user in chat.
3. **Labels:** `03 / About` and `04 / Contact` are accepted.
4. **Background text:** accepted as written. No institution names.
5. **Email (later answer, 2026-12-06):** the user gave the address in chat. The page builds the link with a script. The address is not in the page text. The location line is "Winnipeg, MB". The address is in the page source, in encoded form, and it is public by the user's choice.
6. **Change (2026-12-06):** the user moved Contact into the About page. There is no `/contact/` page. The About page has a "Contact" section (`/about/#contact`) after "Background". The header has no Contact link. The footer and the Work page link to `/about/#contact`. The label `04 / Contact` is not used. Read the Contact page parts of this spec as parts of that section.
7. **Portrait (2026-12-06):** the user approved the portrait on the About page only. It does not go on Home or other pages. Phone: above the text, 160px wide, square. From 768px: right of the story, 200px wide. Hairline border, square corners. Alt text: "Portrait of Myo Minn Oo". Hidden in print. File: `src/assets/portrait.jpg`. This changes the earlier rule "no photo" for the About page.
