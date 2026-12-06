# Design tokens

Status: draft. Waiting for user approval (task S1.1).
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

## Seen on the page, for tasks S1.2 and S1.3
These are rough notes. Task S1.2 must confirm each value.
1. Navigation bar: sticky, 49px high, 95% `--bg`, 8px blur, 1px `--line` border below.
2. Primary button: `--invert-bg` fill, `--invert-fg` text, 11px bold mono, padding 8px 20px, square corners.
3. Secondary button: `--bg` fill, 1px border, square corners.
4. All corners are square (0px radius). No shadows.
5. Content width: 1280px maximum, with 1px side borders in `--line`.
6. Card grid: 1px gap on a `--line` background. This draws hairlines between cards.
7. Section markers: small mono labels such as "01 / CRAFTING APPS".
8. Motion: color and background change in 0.12s, linear.
9. Dark mode: a toggle in the navigation bar sets `data-theme`.

## Open questions for the user
1. Do you approve the colors and fonts above?
2. Do you want the blue accent, or another accent color?
3. Do you want the mono labels and section markers (for example "01 / ACADEMIC")?
