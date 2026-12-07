# Design system: how to match this website

Use this guide in any repository that must look like https://myominnoo.github.io/.
The guide is written in ASD-STE100 Simplified Technical English.

Source of truth: `src/styles/tokens.css` and `src/styles/base.css` in this repository.
This guide explains them. If the guide and the code disagree, the code is right. Then fix the guide.

Style source: the visual style follows https://getartcraft.com/apps. Only the style was copied. No text, image, logo, or brand name was copied. Keep it that way.

## 1. How to reuse this style in another repository

Choose one way. Use way A for a static site or a plain web app.

**A. Copy two files and the fonts**
1. Copy `src/styles/tokens.css` and `src/styles/base.css` into the other repository.
2. Install the fonts: `npm i @fontsource-variable/archivo @fontsource-variable/inter @fontsource-variable/geist-mono`.
3. Import the fonts, then `tokens.css`, then `base.css`, in this order.
4. Add the theme script from section 4 to the `<head>`.
5. Build pages from the patterns in sections 5 and 6.

**B. Read the raw file from GitHub (for a quick prototype)**
`https://raw.githubusercontent.com/myominnoo/myominnoo.github.io/main/src/styles/tokens.css`
Do not use this in production. A change here would change the other site without a review.

**C. Tailwind or another system**
Keep the same values. Map each token in section 2 to the theme of that system. Do not invent new colors, sizes, or radii.

After any copy, record the date and the commit of this repository in the other repository's README. Update the copy when the tokens change.

## 2. Tokens

### Color (light theme)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#f2f1ee` | Page background |
| `--bg-raised` | `#faf9f7` | Raised surface |
| `--bg-sunken` | `#e9e8e4` | Tag, hover, sunken surface |
| `--ink` | `#101014` | Body text |
| `--ink-strong` | `#000000` | Headings |
| `--muted` | `#1010149e` | Secondary text |
| `--line` | `#10101429` | Hairline |
| `--line-strong` | `#10101466` | Strong hairline, link underline |
| `--accent` | `#2d81ff` | Primary color for shapes: bars, rules, bullets |
| `--accent-ink` | `#1659c4` | Primary color for text and focus rings |
| `--invert-bg` / `--invert-fg` | `#101014` / `#f2f1ee` | Primary button |
| `--danger` | `#b3261e` | Error |

### Color (dark theme, `:root[data-theme='dark']`)
`--bg #121316`, `--bg-raised #101014`, `--bg-sunken #060607`, `--ink #f2f1ee`, `--ink-strong #fff`, `--muted #f2f1ee99`, `--line #f2f1ee26`, `--line-strong #f2f1ee66`, `--accent-ink #74aaff`, `--invert-bg #fff`, `--invert-fg #0b0b0c`, `--danger #ff6259`. `--accent` stays `#2d81ff`.

Rules for color:
1. Use `--accent-ink` for any blue text. Use `--accent` only for shapes. The pale blue fails the contrast rule for small text.
2. Do not use `--faint` for text. It fails the contrast rule. It is only for decoration.
3. Use one accent color. Do not add a second.
4. Both themes must work. Test every page in both.

### Fonts
| Role | Family | Use |
|---|---|---|
| Display | Archivo Variable, weight 620, letter spacing -0.035em | `h1`, `h2`, card titles |
| Body | Inter Variable | Text |
| Label | Geist Mono Variable, 11px, uppercase, letter spacing 0.15em | Labels, tags, nav, years, buttons |

Fonts are self-hosted through Fontsource. Do not load fonts from a third party.

### Type scale
`--size-h1` 2.25rem (3.75rem from 768px). `--size-title` 1.875rem. `--size-lead` 1.125rem. `--size-body` 1rem. `--size-label` 0.6875rem. `--size-tag` 0.625rem. Body line height 1.5 to 1.6. Display line height 1.02 to 1.2.

### Space and layout
- Space scale (4px base): `--space-1` 0.25rem to `--space-8` 5rem.
- Page padding: `--pad-x` 1.5rem (2.5rem from 768px). `--pad-y` 3.5rem (5rem from 768px).
- Container: `--container` 1280px. Reading width: `--measure-lead` 576px. Hero width: `--measure-hero` 768px.
- Header height: `--nav-height` 49px. Control height: `--control-height` 48px.
- Breakpoints: 640px, 768px, 1024px, 1280px. In `rem`: 40, 48, 64, 80.
- Corners are square. Do not use `border-radius` (except 0). Do not use shadows. Use 1px hairlines instead.
- Motion: `--fast` 0.12s linear for color changes.

## 3. Layout rules
1. **One page, many sections.** A section has a bar on top, then content. Each section is a full-width block with a 1px top border.
2. **Section bar** (`SectionBar.astro`): sticky under the header (`top: var(--nav-height)`), 80% page color with a 12px blur. Left: the name in `--accent-ink`, mono, uppercase, for example `01 / Academic / Key papers`. Right: the count, for example `2 of 4`, muted.
3. **Two-column detail.** From 768px, a section is a grid: the heading in the first column (1fr), the content in the second (2fr). Below 768px, one column.
4. **Hairline grids.** Cards sit in a grid with 1px gaps that show the line color. One column, then two from 640px, then three from 1024px.
5. **Lists** are plain rows with a 1px line between them. A row has a label column and a text column.
6. **Hero:** text on the left, a portrait on the right (1.5fr / 1fr from 1024px). Leave room on the right for the ruler (60px).
7. **Footer:** four columns of links, then one base line.
8. Number sections in order: 01 Academic, 02 Work, 03 Principles, 04 Contact. Keep the same order in the nav, the footer, and the bars.

## 4. Theme: light and dark
- The theme is the attribute `data-theme` on `<html>`: `light` or `dark`.
- Set it before the page paints, so there is no flash. Put this script in `<head>`:
```html
<script is:inline>
  (function () {
    var t = null;
    try { t = localStorage.getItem('theme'); } catch (e) {}
    if (t !== 'light' && t !== 'dark') {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = t;
  })();
</script>
```
- The toggle (`ThemeToggle.astro`) writes `theme` to `localStorage`. The key is `theme`. Use the same key in every repository, so the choice is shared on the same domain.
- Images that must differ per theme (the portrait) use two `<img>` elements. CSS shows one by `data-theme`. Do not swap the file with script.

## 5. Components (names in this repository)
| Component | Purpose | Key rules |
|---|---|---|
| `Header` | Sticky bar: brand, links, theme toggle | Brand shows `MMO`. At the top and while scrolling up, it opens to the full name. Links are mono, uppercase, muted. The section on screen is current (`aria-current`). Below 768px the links sit in a panel. |
| `SectionBar` | Section label | See section 3, rule 2. |
| `Card`, `CardGrid` | Index chip, category, title, teaser, tags | Whole card is one link. Hover: a 2px accent bar draws left to right (0.3s). The title and the "Open page" text turn `--accent-ink`. |
| `Ruler` | Fixed right strip with a page scale and docked section names | From 1024px, with a real hover. Hidden in print. |
| `Motion` | Reveal on scroll, smooth scrolling, year rail | See section 6. |
| `KeyPapers`, `PublicationList` | Papers with year labels | Year label has the class `yr`. |
| `Footer` | Links to all sections and subsections | Hidden in print. |
| `.button`, `.tag`, `.label` (in `base.css`) | Controls and labels | Button: 48px high, 1px border, mono, uppercase. Primary button is inverted. Tag: 10px mono on `--bg-sunken`. |

## 6. Motion
All motion has a fallback. Without script, or with reduced motion, the page is still complete.

1. **Reveal.** A block starts at opacity 0, 28px down, 8px blur. It settles in 0.7s with `cubic-bezier(0.2, 0.9, 0.2, 1)`. Blocks that enter together come 70ms apart (6 steps at most). A block above the view shows at once. The script sets the hidden state itself, so nothing stays hidden if the script fails.
2. **Smooth scrolling:** Lenis (`lerp: 0.12`, `anchors: true`). Off with reduced motion. Scripts that scroll the page use `window.scrollTo`, which works with Lenis.
3. **Year rail.** From 40rem a year label is sticky at the left of its row, under the section bar. Its digits spin a full turn (0.9s, 70ms apart) once, when 60% visible. The year keeps the normal label style.
4. **Ruler and docked names.** The page scale morphs between page scale and screen scale on hover. Section names dock to the top and bottom stacks and move letter by letter with the scroll.
5. **Photo hover.** A 2px accent bar draws along the bottom edge (0.3s). The photo grows 3% inside its frame (0.6s). The caption turns blue. Only where a real hover exists (`@media (hover: hover)`).
6. Respect `prefers-reduced-motion` and `prefers-reduced-transparency` everywhere. Do not animate layout (width, height, top). Use `transform`, `opacity`, and `filter`.

## 7. Accessibility checklist
1. Text contrast is 4.5:1 or more. Use the tokens in section 2.
2. Every interactive element has a visible focus ring: `:focus-visible { outline: 2px solid var(--accent-ink); outline-offset: 2px }`.
3. Do not put `aria-label` on a `<span>` or a `<div>` without a role. Use visually hidden text (`.sr-only`) instead. Hide decoration with `aria-hidden="true"`.
4. Touch targets are 44px or more on phones.
5. Links look like links: underline with `--line-strong`, then `currentColor` on hover.
6. Print: dark text on white, no header, no footer, no ruler, link addresses shown. Everything is visible (no reveal hiding).
7. Targets: Lighthouse 90 or more in all four categories. Layout shift 0.

## 8. Writing and content rules
1. Write in ASD-STE100. Short sentences. One instruction in each sentence. Active voice.
2. No marketing language. No calls to action such as "Buy now".
3. Academic and Work have equal weight. Keep Work quiet: facts and results only.
4. Use one word for one thing.
5. Keep personal and confidential facts out of public pages. A fact enters only with the owner's approval of that item.

## 9. Images and icons
- Portrait: `src/assets/portrait.webp` (light) and `portrait-dark.webp` (dark). 4:5 ratio, 960px wide, WebP quality 88. Crop out any watermark before use.
- Social image: `public/og.png`, 1200×630.
- Favicons: `public/favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` (a crop of the engraved portrait on `#f2f1ee`).
- No stock photos. Prefer a diagram or a data picture.

## 10. Head, SEO, and files
- One `<title>`, one description, a canonical link, Open Graph and Twitter tags. See `src/layouts/Base.astro`.
- A sitemap and `robots.txt`. Exclude test pages (`/tokens/`) and redirect pages from the sitemap.
- Search: Pagefind runs after the build (`astro build && pagefind --site dist`). Search works only on the built site, not in `npm run dev`.
- Analytics load only on indexed public pages.

## 11. What we learnt (pitfalls)
1. **Contrast.** The brand blue fails on small text. The fix was two tokens: `--accent` for shapes, `--accent-ink` for text. Do the same in new work.
2. **Sticky and transforms.** A `position: sticky` element must not sit inside a parent that keeps a `transform` or `filter` after its reveal ends. Remove the hidden state when the block is in.
3. **Scoped CSS.** In Astro, scoped styles do not reach HTML inserted with `set:html`. Use `:global()` for those.
4. **Library CSS wins.** Pagefind and similar libraries set their own padding and sizes with high specificity. Use a more specific selector or `!important` on that one property.
5. **Reveal with a safe default.** Add the hidden state with script, never with plain CSS. Then a script failure cannot hide content.
6. **Hash links and smooth scrolling.** With Lenis, keep `scroll-margin-top: var(--nav-height)` on sections. Test that `/#work` lands under the header.
7. **Path collisions on GitHub Pages.** A repository named `cv` publishes at `/cv/` on the same domain and wins over the main site. Do not use the path of another repository for files.
8. **Files not found on the live site.** After a deploy, download the Pages artifact (`gh run download`) to see what was published.
9. **`aria-label` on a span** fails the Lighthouse audit. See section 7.
10. **Dev and build differ.** Search needs a build. Test search on the built preview.
11. **Do not copy the reference.** Match the measured style, not the content.

## 12. Checklist for a new site or app under the main domain
- [ ] Copy `tokens.css`, `base.css`, and install the three font packages.
- [ ] Add the theme script and the toggle. Use the `theme` key.
- [ ] Use the Header, the section bar, the card, and the footer patterns.
- [ ] Use only the tokens. No new colors, radii, or shadows.
- [ ] Use `--accent-ink` for blue text.
- [ ] Add reveal motion with the same values, with all fallbacks.
- [ ] Test light and dark, 375px to 1280px, keyboard, reduced motion, and print.
- [ ] Run Lighthouse. Reach 90 or more.
- [ ] Add favicons and an Open Graph image.
- [ ] Write the copy in ASD-STE100.
- [ ] Record in the README which commit of this repository you copied from.

## 13. Where the full detail is
- `specs/design-tokens.md`: measured values from the reference site.
- `specs/hud.md`: header, section bars, ruler, docked names, motion, and year rail.
- `specs/home-pitch.md`: the Home page flow.
- `specs/deploy.md`: deploy and the live checks.
- `/tokens/` (page on this site): a test page that shows the tokens.
