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
        blurb: "With comments too. Perfect for editors, terminals, and anything JSON-shaped.",
        exampleLabel: "A mapping in your config",
        example: `"mappings": [{
  "from": "font.face",
  "to": "editor.fontFamily"
}]`,
    },
    {
        name: "Ghostty",
        extensions: ["key = value"],
        tone: "sage",
        blurb: "Set the format to ghostty and Bloom writes Ghostty's native config — extensionless files included.",
        exampleLabel: "~/.config/ghostty/config",
        example: `font-family = JetBrains Mono
font-size = 13`,
    },
    {
        name: "TOML",
        extensions: [".toml"],
        tone: "lilac",
        blurb: "Comments stay put while values change. Great for Starship and any other TOML app you use.",
        exampleLabel: "~/.config/starship.toml",
        example: `palette = "catppuccin_mocha"
# comments stay untouched`,
    },
    {
        name: "Help adding more",
        extensions: ["your idea here"],
        tone: "petal",
        wide: true,
        blurb: "Bloom only speaks a handful of formats so far. I'm looking for people to help me extend the app — new formats, new editors, and fresh ideas are all welcome.",
        exampleLabel: "bring an app you love",
        example: `# got a format in mind?
# open an issue or a PR — every petal helps`,
        href: site.links.github,
        linkLabel: "Contribute on GitHub",
    },
];

export const formatFootnote =
    "No format set? Bloom guesses from the file extension. Extensionless files default to JSON.";
