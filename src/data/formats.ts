/**
 * Format cards shown in the "Supported formats" section.
 */
import { site } from "./site";

export type FormatTone = "butter" | "sage" | "lilac" | "petal";

export interface FormatCard {
    name: string;
    extensions: string[];
    tone: FormatTone;
    blurb: string;
    example: string;
    exampleLabel: string;
    /** Optional call-to-action link shown under the blurb. */
    href?: string;
    linkLabel?: string;
    /** Spans the whole row on desktop with text and example side by side. */
    wide?: boolean;
}

export const formats: FormatCard[] = [
    {
        name: "JSON",
        extensions: [".json", ".jsonc"],
        tone: "butter",
        blurb: "Update a single field without rewriting the whole file. Bloom also reads JSONC files with comments and trailing commas.",
        exampleLabel: "Zed mapping",
        example: `
          {
            "ui_font_family": "JetBrains Mono",
            "buffer_font_family": "JetBrains Mono"
          }
        `,
    },
    {
        name: "Ghostty",
        extensions: [".ghostty", "key = value"],
        tone: "sage",
        blurb: "Set the format to “ghostty” for files without an extension. Bloom updates the last active line for each setting.",
        exampleLabel: "~/.config/ghostty/config.ghostty",
        example: `
          font-family = JetBrains Mono
          font-size = 13
        `,
    },
    {
        name: "TOML",
        extensions: [".toml"],
        tone: "lilac",
        blurb: "Select a palette you’ve defined in Starship. Bloom updates the value and preserves comments in the file.",
        exampleLabel: "~/.config/starship.toml",
        example: `
          palette = "catppuccin_mocha"
          # Use my dark palette
        `,
    },
    {
        name: "Missing a format?",
        extensions: ["your idea here"],
        tone: "petal",
        wide: true,
        blurb: "Tell us which app you use and share a small example with any personal information removed. You can also contribute a new editor.",
        exampleLabel: "Example request",
        example: `
          Could Bloom update the font in
          my INI file?
        `,
        href: site.links.issues,
        linkLabel: "Open an issue",
    },
];
