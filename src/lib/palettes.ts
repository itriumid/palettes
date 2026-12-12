// The palettes and themes on offer. Each palette has a light and a dark version, and the theme
// (System, Light, Dark) picks between them. Colors live in palettes.css, keyed by `id`.
// No imports, so the contrast check can run in Node without a bundler.

export const PALETTES = [
  { id: "rhodonite", label: "Rhodonite" },
  { id: "catppuccin-mocha", label: "Catppuccin Mocha" },
  { id: "catppuccin-macchiato", label: "Catppuccin Macchiato" },
  { id: "catppuccin-frappe", label: "Catppuccin Frappé" },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];

/** Itrium's own palette, and the one applications start with. */
export const DEFAULT_PALETTE: PaletteId = "rhodonite";

export function isPaletteId(value: unknown): value is PaletteId {
  return PALETTES.some((palette) => palette.id === value);
}

/**
 * Rhodonite's colors for code: syntax highlighting and the sixteen terminal colors, for editor
 * and terminal themes (the Rhodonite editor theme, the terminal themes). Applications don't use
 * them. The hues sit next to the pink rather than competing with it: muted and a little warm on
 * dark, deepened in the same hue on light, where the pastels can't be read. Pink is never text on
 * a light background, so light mode's pink is a deep rose.
 *
 * `codeColorProblems` in check.ts checks every one against the surfaces code sits on.
 */
export const CODE_COLORS = {
  dark: {
    syntax: {
      rose: "#f58c9d",
      sage: "#a9c9a0",
      sand: "#e6cf98",
      blue: "#9fb5d8",
      pink: "#febfca",
      teal: "#9dcec7",
      /** A step quieter than the text, so code reads by its words, not its brackets. */
      punctuation: "#d4d4d4",
    },
    terminal: {
      black: "#3e3e3e", red: "#f58c9d", green: "#a9c9a0", yellow: "#e6cf98",
      blue: "#9fb5d8", magenta: "#febfca", cyan: "#9dcec7", white: "#d4d4d4",
      brightBlack: "#969696", brightRed: "#f9a8b5", brightGreen: "#c0dcb7", brightYellow: "#f1dfb4",
      brightBlue: "#bacce8", brightMagenta: "#ffd7de", brightCyan: "#bae1db", brightWhite: "#f2f2f2",
    },
  },
  light: {
    syntax: {
      rose: "#b03a4f",
      sage: "#3f7339",
      sand: "#7f6216",
      blue: "#3a5f93",
      pink: "#a84d60",
      teal: "#2f7069",
      punctuation: "#4a4a4a",
    },
    terminal: {
      black: "#2b2b2b", red: "#b03a4f", green: "#3f7339", yellow: "#7f6216",
      blue: "#3a5f93", magenta: "#a84d60", cyan: "#2f7069", white: "#e4e4e4",
      brightBlack: "#6b6b6b", brightRed: "#b8455a", brightGreen: "#477e41", brightYellow: "#86671a",
      brightBlue: "#4a70a6", brightMagenta: "#b0566a", brightCyan: "#367a72", brightWhite: "#ffffff",
    },
  },
} as const;

/** One palette's colors for code, by scheme: syntax highlighting and the sixteen terminal colors. */
export type CodeColors = {
  [scheme in "dark" | "light"]: {
    syntax: Record<keyof (typeof CODE_COLORS)["dark"]["syntax"], string>;
    terminal: Record<keyof (typeof CODE_COLORS)["dark"]["terminal"], string>;
  };
};

/**
 * Catppuccin's colors for code (https://catppuccin.com): its terminal colors as its own terminal
 * ports have them (catppuccin/alacritty), and syntax colors in the same slots as Rhodonite's:
 * rose is Catppuccin's red, sage green, sand yellow, blue blue, pink mauve (its accent), teal
 * teal, punctuation overlay 2. Each dark flavor pairs with Latte in light mode, as the palettes
 * in palettes.css do.
 *
 * Adapted where a color misses level AA on the surfaces code sits on: its lightness stepped,
 * hue and saturation kept, until it passes, lighter on dark and darker on Latte. Each adapted
 * color has Catppuccin's own next to it. Latte needs the most: most of its colors are made for
 * larger, bolder text than a terminal's.
 */
const LATTE_CODE_COLORS = {
  syntax: {
    rose: "#c60e36", // #d20f39, adapted
    sage: "#2d701e", // #40a02b, adapted
    sand: "#895712", // #df8e1d, adapted
    blue: "#0a55ea", // #1e66f5, adapted
    pink: "#7f2bee", // #8839ef, adapted
    teal: "#116e73", // #179299, adapted
    punctuation: "#5f6173", // #7c7f93, adapted
  },
  terminal: {
    black: "#5c5f77",
    red: "#d20f39",
    green: "#327c21", // #40a02b, adapted
    yellow: "#996114", // #df8e1d, adapted
    blue: "#1761f5", // #1e66f5, adapted
    magenta: "#c71f9a", // #ea76cb, adapted
    cyan: "#13797e", // #179299, adapted
    white: "#acb0be",
    brightBlack: "#6a6d82", // #6c6f85, adapted
    brightRed: "#d42136", // #de293e, adapted
    brightGreen: "#347c2b", // #49af3d, adapted
    brightYellow: "#99600c", // #eea02d, adapted
    brightBlue: "#2e5cff", // #456eff, adapted
    brightMagenta: "#d10290", // #fe85d8, adapted
    brightCyan: "#227980", // #2d9fa8, adapted
    brightWhite: "#bcc0cc",
  },
} as const;

/** Each palette's colors for code: Rhodonite's are `CODE_COLORS`. */
export const PALETTE_CODE_COLORS = {
  rhodonite: CODE_COLORS,
  "catppuccin-mocha": {
    dark: {
      syntax: {
        rose: "#f38ba8",
        sage: "#a6e3a1",
        sand: "#f9e2af",
        blue: "#89b4fa",
        pink: "#cba6f7",
        teal: "#94e2d5",
        punctuation: "#949ab3", // #9399b2, adapted
      },
      terminal: {
        black: "#45475a",
        red: "#f38ba8",
        green: "#a6e3a1",
        yellow: "#f9e2af",
        blue: "#89b4fa",
        magenta: "#f5c2e7",
        cyan: "#94e2d5",
        white: "#a6adc8",
        brightBlack: "#82859d", // #585b70, adapted
        brightRed: "#f37799",
        brightGreen: "#89d88b",
        brightYellow: "#ebd391",
        brightBlue: "#74a8fc",
        brightMagenta: "#f2aede",
        brightCyan: "#6bd7ca",
        brightWhite: "#bac2de",
      },
    },
    light: LATTE_CODE_COLORS,
  },
  "catppuccin-macchiato": {
    dark: {
      syntax: {
        rose: "#ed8796",
        sage: "#a6da95",
        sand: "#eed49f",
        blue: "#8aadf4",
        pink: "#c6a0f6",
        teal: "#8bd5ca",
        punctuation: "#9ea4be", // #939ab7, adapted
      },
      terminal: {
        black: "#494d64",
        red: "#ed8796",
        green: "#a6da95",
        yellow: "#eed49f",
        blue: "#8aadf4",
        magenta: "#f5bde6",
        cyan: "#8bd5ca",
        white: "#a5adcb",
        brightBlack: "#898ea6", // #5b6078, adapted
        brightRed: "#ec7486",
        brightGreen: "#8ccf7f",
        brightYellow: "#e1c682",
        brightBlue: "#78a1f6",
        brightMagenta: "#f2a9dd",
        brightCyan: "#63cbc0",
        brightWhite: "#b8c0e0",
      },
    },
    light: LATTE_CODE_COLORS,
  },
  "catppuccin-frappe": {
    dark: {
      syntax: {
        rose: "#eda0a1", // #e78284, adapted
        sage: "#a6d189",
        sand: "#e5c890",
        blue: "#99b4f0", // #8caaee, adapted
        pink: "#cda4e8", // #ca9ee6, adapted
        teal: "#81c8be",
        punctuation: "#adb3cb", // #949cbb, adapted
      },
      terminal: {
        black: "#51576d",
        red: "#e78284",
        green: "#a6d189",
        yellow: "#e5c890",
        blue: "#8caaee",
        magenta: "#f4b8e4",
        cyan: "#81c8be",
        white: "#a5adce",
        brightBlack: "#989db0", // #626880, adapted
        brightRed: "#e87e7f", // #e67172, adapted
        brightGreen: "#8ec772",
        brightYellow: "#d9ba73",
        brightBlue: "#7b9ef0",
        brightMagenta: "#f2a4db",
        brightCyan: "#5abfb5",
        brightWhite: "#b5bfe2",
      },
    },
    light: LATTE_CODE_COLORS,
  },
} as const satisfies Record<PaletteId, CodeColors>;

/**
 * Terminal colors that are background shades by convention, not text: black on dark, white on
 * light. They're the only code colors that don't reach 4.5:1.
 */
export const TERMINAL_BACKGROUND_SHADES = {
  dark: ["black"],
  light: ["white", "brightWhite"],
} as const;

export const THEMES = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

export type ThemePreference = (typeof THEMES)[number]["value"];

export function isThemePreference(value: unknown): value is ThemePreference {
  return THEMES.some((theme) => theme.value === value);
}

/**
 * Where an application saves its choices in `localStorage`. Its app.html reads the same keys
 * before the first paint, so the window never flashes the default colors.
 */
export function storageKeys(prefix: string) {
  return { theme: `${prefix}:theme`, palette: `${prefix}:palette` };
}
