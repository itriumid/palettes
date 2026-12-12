# Palettes

The color palettes in [Itrium](https://itrium.id)'s free applications,
[Honk](https://github.com/itriumid/honk) and [Hindsight](https://github.com/itriumid/hindsight),
with the Svelte pickers that switch them and the contrast check every palette has to pass.

- **Rhodonite**, Itrium's own: graphite with pink running through it. The default.
- **Catppuccin Mocha, Macchiato and Frappé**, adapted from [Catppuccin](https://catppuccin.com),
  each paired with Catppuccin Latte in light mode.

Every palette has a light and a dark version. The theme (System, Light or Dark) picks between
them, and follows the system unless someone chooses otherwise.

## Usable, not just pretty

Every palette meets level AA of the Web Content Accessibility Guidelines in every theme state:
4.5:1 for text and muted text on every surface, for text on the accent, and for text on an
accent tint; 3:1 for the focus outline and for accent lines that show a state. Four things make
sure that holds where people actually see it:

1. **A failing palette can't be published.** `pnpm test` works out each palette in every theme
   state the way the browser's cascade would and checks every pairing. It's a required check on
   every pull request, and the release workflow runs it again before publishing. The checker
   has tests of its own, with deliberately broken palettes, so it can't quietly pass everything.
2. **Each application checks the colors as it uses them.** The checker is part of the package
   (`@itrium/palettes/check`). Applications run it against this stylesheet plus their own, check
   that every accent line in their components uses `--accent-edge`, and check that the saved
   choice is applied before the first paint.
3. **People look at it.** Every pull request screenshots `preview/`, every palette in light and
   dark, as an artifact on the run.
4. **What's installed is what was tested.** Applications pin an exact version, so an update is a
   pull request their own checks run on, and every version on npm is published from this
   repository's release workflow with a provenance attestation.

## Using it

```sh
pnpm add @itrium/palettes
```

Import the stylesheet before your own, so your own can build on its tokens:

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import "@itrium/palettes/palettes.css";
  import "../app.css";
  import { onMount } from "svelte";
  import { theme } from "$lib/theme";

  let { children } = $props();
  onMount(() => theme.apply());
</script>
```

One `Theme` per application, saved under its own prefix:

```ts
// src/lib/theme.ts
import { Theme } from "@itrium/palettes";

export const theme = new Theme({
  storagePrefix: "honk", // honk:theme and honk:palette in localStorage
  onApply: (choice) => {
    // For what the stylesheet can't reach, like a native title bar. null follows the system.
  },
});
```

The pickers take it as a property:

```svelte
<script lang="ts">
  import { PalettePicker, ThemeSwitcher } from "@itrium/palettes";
  import { theme } from "$lib/theme";
</script>

<PalettePicker {theme} />
<ThemeSwitcher {theme} />
```

So the window never flashes the default colors, `app.html` applies the saved choice before the
first paint. A palette the stylesheet doesn't know falls back to Rhodonite, so this never needs
to change when a palette is added:

```html
<script>
  try {
    const root = document.documentElement;
    const theme = localStorage.getItem("honk:theme");
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
    const palette = localStorage.getItem("honk:palette");
    if (palette && palette !== "rhodonite") root.dataset.palette = palette;
  } catch {}
</script>
```

And a test, run in Continuous Integration:

```js
// tests/palettes.test.mjs, run with `node --test`
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STYLESHEET_URL, accentLineProblems, paletteProblems, prePaintProblems } from "@itrium/palettes/check";

test("every palette meets level AA as we use it", () => {
  const css = readFileSync(STYLESHEET_URL, "utf8") + readFileSync("src/app.css", "utf8");
  assert.deepEqual(paletteProblems(css), []);
});
```

`paletteProblems` reads your theme rules in either quote (`[data-theme="light"]` or
`[data-theme='light']`), so a formatter's choice doesn't hide them. `accentLineProblems` takes
your stylesheets and components, and finds a pink line written either way: a CSS declaration in
`var(--accent)`, or a Tailwind class that draws one (`border-accent`, `ring-accent`,
`decoration-accent`, `accent-accent` and the like), where `-accent-edge` is the one to use.
`prePaintProblems` takes `app.html` and your prefix. Each returns a list of what's wrong, empty when everything passes.
In Node, import the palette list from `@itrium/palettes/palettes`; the main entry includes the
Svelte components, which only a bundler can load.

## The tokens

| Token | Use |
| --- | --- |
| `--bg` | The window's background |
| `--surface` | Cards, pads and rows on it |
| `--elevated` | Controls: buttons, menus, inputs |
| `--border` | Borders that don't show a state |
| `--text`, `--muted` | Text and secondary text |
| `--accent`, `--on-accent` | The one accent fill, and text on it |
| `--accent-edge` | The accent as a line: a border, outline, underline or `accent-color`. Light palettes deepen it so it reaches 3:1 |
| `--tint-strength` | How strongly the accent tints a surface with text on it: `color-mix(in srgb, var(--accent) var(--tint-strength), transparent)` over `--surface` |
| `--focus` | The focus outline |

**Fills use the accent; lines use the accent edge.** The accent keeps one meaning everywhere:
what's playing, what has focus, the primary action.

Rhodonite:

| Token | Dark | Light |
| --- | --- | --- |
| Background | `#2B2B2B` | `#FAFAFA` |
| Surface | `#352E31` | `#FFFFFF` |
| Elevated | `#41383C` | `#F1F1F1` |
| Border | `#574A4F` | `#E4E4E4` |
| Text | `#F2F2F2` | `#2B2B2B` |
| Muted | `#AAAAAA` | `#6B6B6B` |
| Accent | `#FEBFCA` | `#FEBFCA` |
| Accent edge | `#FEBFCA` | `#C46475` |
| Focus | `#FEBFCA` | `#2B2B2B` |

The Catppuccin palettes map Catppuccin's colors onto the same tokens: background on `base`,
surfaces on `mantle`, elevated controls on `surface0`, borders on `surface1`, muted text on
`subtext1`, and `mauve` as the accent, the default in Catppuccin's own ports. Text on the accent
is `crust` in the dark flavors and Latte's `base` in light mode.

## Code colors

Rhodonite also has colors for code: syntax highlighting and the sixteen terminal colors, for
editor and terminal themes like the
[Rhodonite editor theme](https://github.com/itriumid/vscode-theme-rhodonite). Applications
don't use them. They're in `CODE_COLORS`, from `@itrium/palettes/palettes`:

```js
import { CODE_COLORS } from "@itrium/palettes/palettes";

CODE_COLORS.dark.syntax.sage; // "#a9c9a0"
CODE_COLORS.light.terminal.brightBlack; // "#6b6b6b"
```

| Syntax | Dark | Light |
| --- | --- | --- |
| Pink | `#FEBFCA` | `#A84D60` |
| Rose | `#F58C9D` | `#B03A4F` |
| Sage | `#A9C9A0` | `#3F7339` |
| Sand | `#E6CF98` | `#7F6216` |
| Blue | `#9FB5D8` | `#3A5F93` |
| Teal | `#9DCEC7` | `#2F7069` |
| Punctuation | `#D4D4D4` | `#4A4A4A` |

The terminal colors use the same hues, with brighter variants on dark and deeper ones on light.
Light mode's pink is a deep rose, because pink is never text on a light background.
`codeColorProblems`, from `@itrium/palettes/check`, checks every syntax color at 4.5:1 on the
background, surface and elevated colors, and every terminal color at 4.5:1 on the background.
The exceptions are black on dark and white on light, which are background shades by convention
(`TERMINAL_BACKGROUND_SHADES`).

### Every palette's code colors

`PALETTE_CODE_COLORS` has a set for every palette, keyed by its id, in the same shape;
Rhodonite's is `CODE_COLORS`. The Catppuccin flavors use Catppuccin's own terminal colors (as its
terminal ports have them) and its syntax colors in Rhodonite's slots: rose is red, sage green, sand
yellow, pink mauve, punctuation overlay 2. Each dark flavor pairs with Latte in light mode. Where
one misses 4.5:1, its lightness is stepped until it passes, keeping its hue: Latte's yellows,
greens, cyans and pinks deepen most, and bright black lightens in every dark flavor. Each adapted
color has Catppuccin's own value next to it in `palettes.ts`.

```js
import { PALETTE_CODE_COLORS } from "@itrium/palettes/palettes";
import { codeColorProblems } from "@itrium/palettes/check";

PALETTE_CODE_COLORS["catppuccin-mocha"].dark.terminal.green; // "#a6e3a1"
codeColorProblems(css, PALETTE_CODE_COLORS["catppuccin-mocha"], "catppuccin-mocha"); // []
```

### White, black, and programs that assume a dark background

Because white is a background shade on light (`#E4E4E4` on `#FAFAFA`), a program that draws its
quiet text in white disappears in light mode. Many do: they assume a dark background, where white
with the dim attribute makes a soft gray. On Rhodonite dark that gray is `#909090` and reads
fine; on light, white dimmed toward the background is barely darker than it. Black on dark has the
same problem the other way round. So:

- **What we make draws quiet text in bright black** (ANSI 8, `#969696` on dark, `#6B6B6B` on
  light), which reaches 4.5:1 in both modes, never in white or black.
- **Other programs need their light setting.** Claude Code is the one met most: its `dark-ansi`
  theme uses these colors but draws secondary text in dimmed white. Its choices, by what they
  cost:
  - **Auto (match terminal)**, in `/theme` or `"theme": "auto"` in `~/.claude/settings.json`,
    follows the terminal's light or dark by itself, but uses Claude Code's own colors instead
    of Rhodonite's.
  - **Light mode (ANSI colors only)** keeps Rhodonite's colors and reads well on light, but has
    to be chosen by hand whenever the terminal goes light, and back again after.
  - **A terminal's minimum contrast**, where it has one (Herdr's `minimum_contrast`; about 2 is
    enough), fixes every program at once, but turns faint text into full black, so quiet text
    looks like the rest.

## Adding a palette

1. Add it to `PALETTES` in `src/lib/palettes.ts`.
2. Add its colors to `src/lib/palettes.css`, light and dark, under `data-palette="<id>"`.
3. Run `pnpm test`. A popular palette is adapted until it passes, not shipped as it comes, and
   the adaptations are written down next to its colors.
4. Credit its source here.

## Development

Setting up, pull requests and releasing are in [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

[MIT](LICENSE). Catppuccin's colors are also MIT-licensed, by the
[Catppuccin](https://github.com/catppuccin/catppuccin) organization.
