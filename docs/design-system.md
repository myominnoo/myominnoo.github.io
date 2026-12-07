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
Use only `transform`, `opacity`, and `filter`. Do not animate layout (width, height, top), except the header brand (see 6.6).

### 6.1 Animation on load (hero)
1. The hero text blocks and the portrait enter one after the other. The selectors are `.hero .text > *`, `.hero > .photo`, and `section.hero > :not(.bar)`.
2. Start state: opacity 0, `translateY(28px)`, `blur(8px)`.
3. End state: opacity 1, no transform, no filter.
4. Transition: 0.7s, `cubic-bezier(0.2, 0.9, 0.2, 1)`, on opacity, transform, and filter.
5. Stagger: 70ms between blocks. Use at most 6 steps. Later blocks use the sixth delay.
6. The script adds the class `reveal-on` to `<html>`. The hidden state exists only under that class. If the script fails, nothing is hidden.
7. After `transitionend`, remove the inline transition. Remove the transform and filter, so `position: sticky` still works inside the block.

### 6.2 Animation on scroll (reveal)
1. Targets: `section.detail > :not(.bar)`, `.grid > .card`, and the hero blocks of 6.1. The section bar is never hidden.
2. One `IntersectionObserver` watches all targets. Threshold: 0.12. Each target is revealed once. Then the observer drops it.
3. Blocks that enter in the same batch use the 70ms stagger of 6.1.
4. A block that is already above the view when the page loads (for example after a hash link) shows at once, with no animation.
5. Values are the same as 6.1. Do not add a second style of reveal.
6. Print: show everything. `@media print` removes the hidden state.
7. Reduced motion: show everything. No transform, no blur.

### 6.3 Smooth scrolling (Lenis)
1. Library: Lenis. Settings: `anchors: true`, `lerp: 0.12`. The instance is `window.__lenis`.
2. Off with `prefers-reduced-motion`.
3. Scripts that move the page (ruler click, ruler drag, hash links) use `window.scrollTo` or Lenis anchors. Do not set `scrollTop` directly.
4. Keep `scroll-margin-top: var(--nav-height)` on every section that is a link target.

### 6.4 The ruler
The ruler is a fixed strip on the right edge of the page. It shows where you are, in percent. It is decoration only.

**Structure and look**
1. Component: `Ruler.astro`. It is rendered on every indexed page, from `Base.astro`. It is not on Search or 404.
2. Strip: `position: fixed`, `right: 0`, full height, width 60px, `z-index: 25`.
3. Glass: page color at 55% (`color-mix(in srgb, var(--bg) 55%, transparent)`), with a blur and a fade toward the left. With `prefers-reduced-transparency` or no `backdrop-filter`, use a solid `var(--bg)`.
4. A hairline (`--line`) runs along the left edge of the strip.
5. Ticks: 101 ticks, one for each 1% of the page (0 to 100). Every 5th tick is longer and has a number. Font: Geist Mono, 9px, letter spacing 0.08em, color `--muted`.
6. View box: a shaded box that marks the part of the page that is on screen. A readout inside shows the percent, in three digits and a `%` sign, for example `042%`.
7. Hover line: a line in `--accent` with a soft glow follows the pointer. It shows the percent at that place.

**Two modes**
1. **Page scale (at rest and while scrolling).** The ticks keep a fixed spacing and slide with the page. Few ticks are in view. The glass is denser while the page scrolls.
2. **Screen scale (on hover).** The ruler eases to fit the screen height. All 101 ticks show at once. The view box shows the place on the whole page.
3. A script moves one value, `mode` (0 to 1), toward a target on every frame: `mode = lerp(mode, target, 0.16)`. When the difference is below 0.003, it snaps to the target. Every position (ticks, box, names) is a `lerp` between the two scales by `mode`. There is no jump.
4. With reduced motion, `mode` equals the target at once.

**Constants**
| Name | Value | Meaning |
|---|---|---|
| `PAD` | 16 | Space at the top and bottom of the strip |
| `BAND` | 56 | Height of the view box in page scale |
| mode easing | 0.16 | Lerp factor for each frame |
| `GAP` | 34 | Space between names in screen scale |
| `K` | 0.6 | Letter stagger of the names while scrolling (0 with reduced motion) |

**Behavior**
1. Click on the strip jumps to that place (`window.scrollTo`). Drag scrolls the page. The script captures the pointer (`setPointerCapture`) so the drag continues outside the strip.
2. Show rule: `@media (min-width: 64rem) and (hover: hover)`. It is not on phones, tablets, or touch screens.
3. Accessibility: `aria-hidden="true"`, `data-pagefind-ignore`, no focus stop, `user-select: none`. Hidden in print.
4. Performance: a passive scroll listener, `requestAnimationFrame`, and a `ResizeObserver`. No package.
5. Leave 60px free on the right of the page content from 1024px. The hero reserves this room.

### 6.5 Docked section names (on the ruler)
1. Each section has a name in the attribute `data-ruler`, for example `data-ruler="Publications"`. Use short names in sentence case. They are our own text.
2. The names sit in a layer at `z-index: 24`, `right: 56px`, next to the strip. The layer has no width of its own.
3. Type: Archivo 620, 34px, uppercase, with a halo in the page color so the name stays readable over text.
4. Each name is split into letter spans. A `Range` measures each letter. The script moves each letter with `translate3d` and `scale`.
5. A name has three states:
   - **Upcoming:** the section is below the view. The name sits in the bottom stack.
   - **Current:** the section is on screen. The name sits in its own slot near the top (`START = vh * 0.46`, `END = 70` set the travel).
   - **Past:** the section is above the view. The name sits in the top stack.
6. Each stack shows 3 names at most (`Math.min(count, 3)`). A name grows in from nothing as it enters a stack. Stack spacing is 20px.
7. In stacks, names are small: scale `16 / 34` (`SMALL`). On hover (screen scale) all names return to full size and sit at the place of their section.
8. Letters move with a stagger (`K = 0.6`) so a name flows rather than jumps.
9. A click on a name jumps to the section.

### 6.6 Header brand and scroll-spy
1. The brand shows `MMO`. It opens to `Myo Minn Oo, MBBS, PhD` in two cases: the page is at the top (`scrollY <= 8`), or the user scrolls up.
2. The state is the attribute `data-expanded` on `.site-header`. The CSS animates `max-width` of the `.full` span from 0 to 20rem, and `opacity`. The short part (`MMO`) hides while the full name shows. Timing: 0.35s `ease` for width, 0.25s for opacity. This is the one allowed layout animation. It is small and runs only on this brand.
3. Links: Academic, Work, Principles, Contact, Search. A scroll-spy reads the viewport middle and sets `aria-current="location"` on the link of the section on screen. The current link turns `--ink`. Other links stay `--muted`.
4. Below 48rem the links sit in a panel under the header. A button opens it.
5. With reduced motion, all header transitions are off.

### 6.7 Year rail
1. A year label is an element with the class `yr`. It is used in key papers, publications, the Work list, and the Path list.
2. From 40rem, it is `position: sticky; top: calc(var(--nav-height) + 3.25rem)`, in a label column of 6.5rem. It stays at the left of its row while the row scrolls.
3. The script rebuilds each label into a column of 20 digits. Each digit spins a full turn (0.9s, `cubic-bezier(0.2, 0.9, 0.2, 1)`, 70ms apart). The spin runs once, when the label is 60% visible. A year above the view shows its final digits at once.
4. A `.vh` visually hidden span holds the real text for screen readers. The digit spans are `aria-hidden`. Do not use `aria-label` on the label.
5. The year keeps the normal label style (mono, uppercase, 11px). The size and face do not change.
6. Switch: the attribute `data-year-motion` on `<html>`. To revert, remove it. Steps are in `specs/hud.md`.

### 6.8 Hover and focus states
Use hover only where `@media (hover: hover)` is true. Keep the same state on `:focus-visible`.
| Element | Hover state | Timing |
|---|---|---|
| Text link | Underline color `--line-strong` to `currentColor`; text to `--accent-ink` | `--fast` (0.12s linear) |
| Nav link | Color `--muted` to `--ink` | `--fast` |
| Card | 2px `--accent` bar draws left to right (`scaleX`); title and "Open page" turn `--accent-ink`; the arrow moves | 0.3s ease-out; arrow 0.15s |
| Portrait | 2px `--accent` bar draws along the bottom edge; image scales 1.03 inside its frame; caption turns `--accent-ink` | Bar 0.3s; image 0.6s `cubic-bezier(0.2, 0.9, 0.2, 1)` |
| Button | Primary: opacity 0.9; secondary: background `--bg-sunken` | `--fast` |
| Search Clear | Text `--accent-ink`, background `--bg-raised` | `--fast` |
| Ruler | Mode eases to screen scale; hover line shows | 0.16 per frame |
The portrait frame has `overflow: hidden`, and the 1px border is on the figure. With reduced motion, the transforms are off. The color changes stay.

### 6.9 Fallbacks
| Case | Behavior |
|---|---|
| No script | Nothing is hidden. Year labels show plain text. The ruler is not shown. |
| `prefers-reduced-motion` | No reveal, no Lenis, no year spin, no ruler easing, no header transitions. |
| `prefers-reduced-transparency` | Section bars, header, and ruler use a solid background. |
| No `backdrop-filter` | Same solid backgrounds. |
| Print | Everything visible. No header, footer, ruler, or bars. |
| No hover (touch) | No ruler. No hover states. Tap targets are 44px or more. |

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

## 13. Other design aspects

### Stacking order (z-index)
| Layer | z-index |
|---|---|
| Header | 30 |
| Ruler strip | 25 |
| Docked section names | 24 |
| Section bars | 20 |
| Page content | auto |
Do not add a new level without a reason. Keep these gaps.

### Section bar
Sticky at `top: var(--nav-height)`, z-index 20. Page color at 80% with a 12px blur. Hairlines above and below. The name uses `--accent-ink`. The count (`n of m`) is muted and hides below 640px (40rem). From 48rem the bar has no bottom margin, so a grid section gets a `--space-6` gap. A hero without a grid gets the same gap with `section.hero > .bar + * { margin-top: var(--space-6) }`. Hidden in print.

### Header
Height 49px, z-index 30, page color with an 8px blur, a 1px bottom hairline. The theme toggle is at the right. Keep 44px touch targets on phones.

### Footer
Four columns of links, then one base line. Hidden in print.

### Search page
Pagefind UI, styled to the tokens: square corners (`--pagefind-ui-border-radius: 0`), `--accent-ink` as primary, hairline borders. The Clear button is a quiet mono uppercase label with a left hairline, `padding: 0 var(--space-4) 0 var(--space-5) !important` (Pagefind padding wins otherwise). Result titles use `--ink`. Excerpts use `--muted`. In dev the page shows a message that search needs a build.

### 404 page
Use the normal header and footer. One short message and a link to Home. No ruler, no bars.

### Forms and controls
Height 48px. 1px `--line-strong` border. Square corners. Focus ring: `outline: 2px solid var(--accent-ink); outline-offset: 2px`. Error text uses `--danger`.

### Print
Dark text on white. Hide the header, footer, ruler, section bars, and the theme toggle. Show link addresses after links. Show all revealed content. Avoid breaks inside list rows and papers.

### Anchor links
Each section has an `id`. Use `scroll-margin-top: var(--nav-height)`. The footer and the nav use the same ids.

## 14. Where the full detail is
- `specs/design-tokens.md`: measured values from the reference site.
- `specs/hud.md`: header, section bars, ruler, docked names, motion, and year rail.
- `specs/home-pitch.md`: the Home page flow.
- `specs/deploy.md`: deploy and the live checks.
- `/tokens/` (page on this site): a test page that shows the tokens.
