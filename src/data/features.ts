/**
 * Feature cards shown in the "Why Bloom" section.
 * Add, remove or reorder entries freely — the section renders the list.
 */

export type FeatureIcon = "flower" | "braces" | "eye" | "shield" | "terminal";
export type FeatureTone = "petal" | "butter" | "sage" | "lilac" | "cream";

export interface Feature {
  number: string;
  icon: FeatureIcon;
  tone: FeatureTone;
  title: string;
  body: string;
  /** Span two columns on large screens. */
  wide?: boolean;
  /** Optional mini terminal/code snippet. */
  code?: {
    label: string;
    content: string;
  };
  /** Small key-value chips (used by the CLI card). */
  chips?: string[];
}

export const features: Feature[] = [
  {
    number: "01",
    icon: "flower",
    tone: "petal",
    wide: true,
    title: "One flower, many petals",
    body: "Every linked app is a petal: a config file plus a few mappings. Change a setting once in Bloom, and every mapped petal follows.",
    code: {
      label: "~/.config/bloom/config.json",
      content: `{
  "font": {
    "face": "JetBrains Mono",
    "size": 13
  },
  "petals": [{
    "name": "ghostty",
    "path": "~/.config/ghostty/config",
    "format": "ghostty",
    "mappings": [{
      "from": "font.face",
      "to": "font-family"
    }]
  }]
}`,
    },
  },
  {
    number: "02",
    icon: "braces",
    tone: "butter",
    title: "Dynamic paths",
    body: "Point a mapping at another part of your config with a placeholder. Pick one palette, and every petal gets the right name.",
    code: {
      label: "A petal's mapping",
      content: `{
  "from": "theme.presets.palettes.\${theme.palette}.ghostty",
  "to": "theme"
}`
    },
  },
  {
    number: "03",
    icon: "eye",
    tone: "sage",
    title: "Peek before you apply",
    body: "Not sure what a path resolves to? Peek prints any value from your config without touching a single app file.",
    code: {
      label: "Terminal",
      content: `$ bloom peek -q 'font.face'
"JetBrains Mono"`,
    },
  },
  {
    number: "04",
    icon: "shield",
    tone: "lilac",
    title: "Safe by default",
    body: "Every mapping is validated and every edit is prepared before anything gets written. A missing reference stops the run.",
    chips: ["Automatic backups", "All-or-nothing writes"],
  },
  {
    number: "05",
    icon: "terminal",
    tone: "cream",
    title: "Tiny CLI, big bloom",
    body: "Three friendly commands and nothing to babysit. Edit, peek, apply — then get back to the fun part: tinkering :3.",
    chips: ["bloom edit", "bloom peek", "bloom apply"],
  },
];
