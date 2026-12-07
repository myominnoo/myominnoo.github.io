# Note for other AI sessions: use the shared design

This file has two parts.
1. A block to paste into the `AGENTS.md` of any other repository.
2. Prompts you can give to an AI session in that repository.

The design guide is `docs/design-system.md` in the repository `myominnoo/myominnoo.github.io`.
Do not edit other repositories from here. Paste the block yourself.

---

## Part 1: block for the other repository's AGENTS.md

````markdown
## Visual design: match the main website
This repository must look like https://myominnoo.github.io/ (repository `myominnoo/myominnoo.github.io`).

1. Read the guide first: `/Users/myominnoo/Documents/GitHub/myominnoo.github.io/docs/design-system.md`
   (or on GitHub: https://github.com/myominnoo/myominnoo.github.io/blob/main/docs/design-system.md).
2. Use the tokens in `src/styles/tokens.css` and the base styles in `src/styles/base.css` of that repository. Copy them. Do not invent new values.
3. Do not add a new color, font, border radius, or shadow. Corners are square. Lines are 1px hairlines.
4. Use `--accent-ink` for blue text and `--accent` only for shapes. Never use `--faint` for text.
5. Support light and dark themes with `data-theme` on `<html>` and the `theme` key in `localStorage`. Add the no-flash script from the guide.
6. Fonts: Archivo (display, weight 620), Inter (body), Geist Mono (labels). Self-host them with Fontsource.
7. Use the layout patterns of the guide: section bar, two-column detail, hairline card grid, header, footer.
8. Motion: copy the values from section 6 of the guide. Always add the fallbacks (reduced motion, no script, print).
9. Write all text in ASD-STE100 Simplified Technical English. No marketing language, no calls to action.
10. Before you finish, run the checklist in section 12 of the guide. Test light and dark, phone and desktop, keyboard, and print. Reach Lighthouse 90 or more.
11. Record in the README: "Design copied from myominnoo.github.io at commit <hash>, <date>."
12. If you must differ from the guide, stop and ask the owner. Do not decide alone.
````

---

## Part 2: how to prompt

Give the AI one clear task, the guide path, and a check at the end. Use the pattern below.

**Pattern**
> Read `AGENTS.md` first. Then read `/Users/myominnoo/Documents/GitHub/myominnoo.github.io/docs/design-system.md`. Task: <what to build>. Use only the tokens and patterns in the guide. When you finish, run the checklist in section 12 and tell me which items pass.

**Prompt 1: restyle an existing app**
> Restyle this app to match the design in `design-system.md`. Start with the tokens and the fonts. Then change the header, the page layout, the cards, and the forms, one at a time. Do not change behavior. Show me a before and after for each step.

**Prompt 2: build a new page**
> Add a page called "<name>". Use a section bar, a two-column detail, and a hairline card grid from the guide. Use real content from `<file>`. Do not add new colors or components.

**Prompt 3: add dark mode**
> Add light and dark themes as described in section 4 of `design-system.md`. Use the same `theme` key in `localStorage`. Test every page in both themes.

**Prompt 4: audit only (no changes)**
> Compare this repository with `design-system.md`. List every difference: colors, fonts, spacing, radii, shadows, motion, accessibility. Rank them by how visible they are. Do not change any file.

**Prompt 5: check before you merge**
> Run the checklist in section 12 of `design-system.md` on the current branch. Report each item as pass or fail, with the file and line for each fail.

**Tips**
- Name the guide in every prompt. The AI does not remember it between sessions.
- Ask for small steps and a check after each step.
- Ask the AI to list the differences before it changes code.
- If the AI proposes a new color or component, answer "use the existing tokens" and ask again.
- Update `design-system.md` here first when the style changes. Then update the other repositories.
