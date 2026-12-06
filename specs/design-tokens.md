# Design tokens

Status: draft. Colors and fonts are approved (S1.1). Layout parts are new (S1.2) and wait for approval.
Source: https://getartcraft.com/apps. Read on 2026-12-06 from the page's computed styles.
Use the style only. Do not copy text, images, logos, or brand names.
Do not copy the per-app accent colors. This website does not need them.

## Colors

### Light theme
| Token | Value | Use |
|---|---|---|
| `--bg` | `#f2f1ee` | Page background |
| `--bg-raised` | `#faf9f7` | Raised surfaces |
| `--bg-sunken` | `#e9e8e4` | Sunken surfaces |
| `--ink` | `#101014` | Body text |
| `--ink-strong` | `#000000` | Headings |
| `--muted` | `#1010149e` (62% ink) | Secondary text |
| `--faint` | `#1010146b` (42% ink) | Tertiary text |
| `--line` | `#10101429` (16% ink) | Hairline borders |
| `--line-strong` | `#10101466` (40% ink) | Strong borders |
| `--accent` | `#2d81ff` | Accent (blue) |
| `--accent-ink` | `#1659c4` | Accent for text |
| `--invert-bg` | `#101014` | Dark button background |
| `--invert-fg` | `#f2f1ee` | Dark button text |
| `--danger` | `#b3261e` | Error text |

### Dark theme
Apply with `:root[data-theme="dark"]`.
| Token | Value |
|---|---|
| `--bg` | `#121316` |
| `--bg-raised` | `#101014` |
| `--bg-sunken` | `#060607` |
| `--ink` | `#f2f1ee` |
| `--ink-strong` | `#ffffff` |
| `--muted` | `#f2f1ee99` |
| `--faint` | `#f2f1ee61` |
| `--line` | `#f2f1ee26` |
| `--line-strong` | `#f2f1ee66` |
| `--accent` | `#2d81ff` |
| `--accent-ink` | `#74aaff` |
| `--invert-bg` | `#ffffff` |
| `--invert-fg` | `#0b0b0c` |
| `--danger` | `#ff6259` |

### Color notes
1. The palette is neutral. One blue accent is the only color.
2. Use `--accent` for fills and rules. Do not use it for small text. Use `--accent-ink` for text.
3. Check all contrast ratios in task S8.1. The light `--accent` on `--bg` is probably below 4.5:1.

## Fonts
| Role | Font | Fallback |
|---|---|---|
| Display (headings) | Archivo | system-ui, sans-serif |
| Body | Inter | system-ui, sans-serif |
| Labels, navigation, tags | Geist Mono | ui-monospace, Menlo, monospace |
| Serif (loaded on the site, not seen in use) | Instrument Serif | Georgia, serif |

All four fonts are open-source. Check each license before you self-host (task S2.3).

## Type scale (desktop, from the page)
| Element | Font | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| H1 and H2 (hero) | Archivo | 60px | 620 | 61.2px (1.02) | -0.035em (-2.1px) |
| Body | Inter | 16px | 400 | 24px | normal |
| Label, nav link | Geist Mono | 11px | 500 | 16.5px | not measured |
| Lead paragraph | Inter | 18px | 400 | relaxed | normal |

Notes:
1. Archivo is a variable font. The hero uses weight 620.
2. Labels and navigation use small mono text in the muted color. The active link uses `--ink`.
3. Not measured yet: letter spacing of labels, and the type scale for phones. Task S1.3 covers phones.

## Spacing
Measured spacing values on the page (px): 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 80.
Use a 4px base. Suggested tokens:

| Token | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 24px |
| `--space-6` | 32px |
| `--space-7` | 48px |
| `--space-8` | 80px |

## Layout and grid
1. Page container: 1280px maximum width, centered, with 1px `--line` borders on the left and right sides.
2. Hero text block: 768px maximum width. Lead paragraph: 576px maximum width.
3. Content starts about 41px from the left edge at a 1024px viewport.
4. Card grid: 1px gap on a `--line` background. The gap draws the hairlines between cells.
5. Grid columns: 1 column on phone, 2 from 640px, 4 from 1280px.
6. Page sections have no padding of their own. Inner blocks set the spacing.
7. Breakpoints: 640px, 768px, 1024px, 1280px, 1536px.

## Navigation bar
| Item | Value |
|---|---|
| Position | sticky at the top |
| Height | 49px (48px items plus a 1px bottom border) |
| Background | `--bg` at 95% opacity, with an 8px backdrop blur |
| Border | 1px `--line` at the bottom |
| Link font | Geist Mono, 11px, weight 500, uppercase, letter spacing 1.65px |
| Link size | 48px high, 10px left and right padding |
| Link color | `--muted`. The current page uses `--ink`. |
| Logo cell | 70px wide, at the left edge |
| Action button | Last item at the right edge. 120px wide, dark fill, 11px bold, letter spacing 1.32px |
| Icon buttons | 48px by 48px squares (theme toggle, social link) |
| Menu on phones | A "main menu" button replaces the links |

## Buttons
| Item | Primary | Secondary |
|---|---|---|
| Height | 48px | 48px |
| Padding | 0 24px | 0 24px |
| Fill | `--invert-bg` | `--bg` |
| Text color | `--invert-fg` | `--ink` |
| Border | none | 1px `--line-strong` |
| Font | Geist Mono, 11px, weight 700, uppercase | same |
| Letter spacing | 1.32px | 1.32px |
| Corner radius | 0 | 0 |
| Gap (icon and label) | 8px | 8px |
| Gap between buttons | 12px | |

## Cards (app card)
1. Layout: one column. The whole card is one link on a `--bg` background.
2. Top row: an index chip ("01") and a mono label, 12px from the top.
   - Chip: Geist Mono 11px, 500, uppercase, 4px 8px padding, solid accent fill, black text.
   - Label: Geist Mono 11px, uppercase, letter spacing 1.65px, `--faint`.
3. Image: full card width, about 318px high (a screenshot).
4. Icon: 72px by 72px, below the image.
5. Title: Archivo, 30px, weight 620, letter spacing -0.9px, line height 36px.
6. Description: Inter, 16px, line height 26px, `--muted`.
7. Tag chips: Geist Mono 10px, 500, uppercase, letter spacing 1px.
   - Padding 1px 6px. Fill `--bg-sunken`. Border 1px `--line`. Square corners.
   - Text: `--muted`. A status tag uses `--accent-ink`.
8. Card height: about 661px at 511px width.

## Section markers and labels
1. Small mono labels mark sections, for example "01 / CRAFTING APPS". They use Geist Mono 11px, uppercase.
2. A second label sits at the right side of the same row.
3. Section headings (H2) use the hero style: Archivo 60px, weight 620. A closing heading uses 72px.

## Hover and motion
The site uses utility classes. These are the effects found in the styles.
1. Links and buttons: color and background change in 0.12s, linear.
2. Cards (group hover):
   - The image scales to 1.02 or 1.03.
   - The title text changes to the app color or to `--accent-ink`.
   - A black overlay at 10% opacity appears on the image.
   - A label chip fills with `--invert-bg` and its text becomes `--invert-fg`.
3. Buttons: background changes to `--bg-raised`, `--bg-sunken`, or `--invert-bg`. Opacity falls to 70% to 90%.
4. Borders: `--line` changes to `--line-strong`.
5. Hover effects apply only when the device supports hover. The site also reads `prefers-reduced-motion` and `prefers-color-scheme`.
6. A marquee animation and a spin animation exist. This website does not need them.

## Not yet measured (task S1.3)
1. Layout and type sizes on phone and tablet.
2. The footer.
3. Focus styles for keyboard use.

## Differences for this website
1. Remove per-app colors, product screenshots, and download buttons.
2. Use the card style for publications and projects. Use text and small tags only. Add images only if you approve them.
3. Keep one accent color. The Work part must stay quiet, so use the accent only for links and small marks.

## Open questions for the user
1. Do you approve the colors and fonts above?
2. Do you want the blue accent, or another accent color?
3. Do you want the mono labels and section markers (for example "01 / ACADEMIC")?
