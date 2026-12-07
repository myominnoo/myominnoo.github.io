# Home page spec (M3)

Status: approved by the user on 2026-12-06. Open questions answered: no role line, outline chips, show the location line.
Text source: `specs/content.md`. Style source: `specs/design-tokens.md`.

## Goal
Make the Home page. It names the person, states one idea, and shows two equal doors: Academic and Work.
The page must feel calm and plain. It must not sound like a pitch.

## Page content
Use the Home text in `specs/content.md` word for word.

| Part | Content |
|---|---|
| Section label | `00 / Home` |
| Heading (H1) | Myo Minn Oo |
| Lead | I work on how health evidence becomes fair health care. |
| Intro | One paragraph: "I am an epidemiologist and a medical doctor. ... Lately, I am learning how to work critically with AI." It includes the free-time sentences. Trimmed on 2026-12-06 to avoid repeating the About page. |
| Meta line | Winnipeg, MB |
| Door 1 | `01 / Academic`: Research on infection, equity, and how care reaches people. Papers, teaching, and mentoring. |
| Door 2 | `02 / Work`: Applied research and data work with organizations and communities. How I work, and what I have done. |

## Layout
Phone first. Values come from `specs/design-tokens.md`.

1. **Section label row:** a mono label at the top of the content area, with a hairline under it.
2. **Hero block:**
   - H1: Archivo, 36px on phone and 60px from 768px.
   - Lead: Inter 18px, `--muted`, maximum width 576px. The lead is the first sentence under the H1.
   - Intro and free-time line: Inter 16px, `--muted`, maximum width 576px. 16px between the two paragraphs.
   - Meta line: mono label, `--faint`.
3. **Doors:** two cards in a grid with a 1px hairline gap. 1 column on phone. 2 columns from 640px.
   - Each card is one link. It holds an index chip, a mono label, a title, and the description.
   - The index chip is an outline chip (1px `--line-strong`, transparent fill). It does not use the blue fill. This keeps the page quiet.
   - The card title uses Archivo 30px, weight 620. Titles: "Academic" and "Work".
   - Add a small arrow "→" at the end of the description. It moves 4px right on hover.
4. **Spacing:** block padding 24px by 56px on phone, and 40px by 80px from 768px.

## Hover and focus
1. Card hover: the title changes to `--accent-ink`. The background changes to `--bg-raised`. The change takes 0.12s.
2. Card focus: use the global focus ring. It must show on the whole card.
3. Respect `prefers-reduced-motion`. Remove the arrow movement in that case.
4. Hover effects apply only when the device supports hover.

## Data
Create `src/data/profile.json` with these fields:
- `name`
- `tagline` (the lead sentence)
- `location`

The Home page reads these fields. Do not put the email, phone, or address in this file. The Contact page spec decides on the email.

## Page head
1. Title: `Myo Minn Oo | Epidemiology and health equity`
2. Description: `Epidemiologist and medical doctor. Research and applied work on infection, equity, and how care reaches people.`
3. Remove the temporary text "This website is under construction."

## Scope
In scope:
1. The Home page `src/pages/index.astro`.
2. A `DoorCard` component in `src/components/`.
3. `src/data/profile.json`.
4. Styles for the page.

Out of scope:
1. A photo or portrait.
2. Other pages and the content of the Academic and Work pages.
3. Animation other than the hover effects above.
4. The contact email.

## Acceptance checks
1. `npm run build` passes.
2. The text matches `specs/content.md` word for word.
3. The page shows correctly at 375px, 768px, and 1280px, with no horizontal scroll.
4. Both themes show correctly.
5. Keyboard: Tab moves to each header link, then to each card. The focus ring shows on each.
6. The page has one H1. Headings are in order.
7. The two door links go to `/academic/` and `/work/`. These pages are built in M4 and M5. Until then, the links show the 404 page.
8. The text colors keep at least 4.5:1 contrast in both themes. Check with a tool in S3.4.
9. No private data is in the page, the data file, or the commit.

## Tasks
| Task | Result | Check |
|---|---|---|
| S3.2 | `profile.json` | The file has three fields. No private data. |
| S3.3 | Home page and `DoorCard` | Acceptance checks 1 to 7 |
| S3.4 | Accessibility check | Acceptance check 8 |

## Open questions for the user
1. Do you want a role line under the name, such as "Epidemiologist and medical doctor"? The approved text has none. I recommend none.
2. Do you accept outline index chips instead of the blue fill?
3. Do you accept the meta line "Winnipeg, Canada" under the intro?

## One page (2026-12-06)
Home now holds the Academic, Work, and About sections. The pages `/academic/`, `/work/`, and `/about/` are removed. Their old addresses redirect to `/#academic`, `/#work`, and `/#about`. The door cards are gone. See `specs/hud.md`, section "One page".
