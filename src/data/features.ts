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
    title: "What’s a petal?",
    body: "A petal links an existing app config to Bloom. Here, the mapping reads font.face from Bloom and writes it to Ghostty’s font-family setting.",
    code: {
      label: "~/.config/bloom/config.json",
      content: `
        {
          "font": {
            "face": "JetBrains Mono",
            "size": 13
          },
          "petals": [{
            "name": "ghostty",
            "path": "~/.config/ghostty/config.ghostty",
            "format": "ghostty",
            "mappings": [{
              "from": "font.face",
              "to": "font-family"
            }]
          }]
        }
      `,
    },
  },
  {
    number: "02",
    icon: "braces",
    tone: "butter",
    title: "Dynamic paths",
    body: "Use a placeholder to look up the right value for each app. Here, the active palette supplies a Zed theme and theme.variant picks regular or italic.",
    code: {
      label: "A petal's mapping",
      content: `
        {
          "from": "theme.active.zed.\${theme.variant}",
          "to": "theme"
        }
      `
    },
  },
  {
    number: "03",
    icon: "eye",
    tone: "sage",
    title: "Peek before you apply",
    body: "Check a value in your Bloom config without changing any app files. This command prints the saved font name.",
    code: {
      label: "Terminal",
      content: `
        $ bloom peek -q 'font.face'
        "JetBrains Mono"
      `,
    },
  },
  {
    number: "04",
    icon: "shield",
    tone: "lilac",
    title: "Checks before writes",
    body: "Bloom prepares every edit before updating any app. It then backs up and writes one file at a time. If a write fails, earlier changes remain.",
    chips: ["Automatic backups", "Staged edits"],
  },
  {
    number: "05",
    icon: "terminal",
    tone: "cream",
    title: "Tiny CLI, big bloom",
    body: "Edit your config, check the values, and apply them when you’re ready. Bloom runs on demand, so there’s no background service.",
    chips: ["bloom edit", "bloom peek", "bloom apply"],
  },
];
