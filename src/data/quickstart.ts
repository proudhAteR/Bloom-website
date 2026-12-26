/**
 * Steps shown in the "Quick start" section.
 */

export interface QuickStep {
  number: string;
  title: string;
  body: string;
  label: string;
  code: string;
  /** Text placed on the clipboard when it differs from the displayed code. */
  copy?: string;
  note?: string;
}

export const quickSteps: QuickStep[] = [
  {
    number: "01",
    title: "Install with Bun",
    body: "Grab the repo, build the binary, and put bloom on your PATH.",
    label: "terminal",
    code: [
      "git clone \\",
      "https://github.com/proudhAteR/bloom.git",
      "cd bloom",
      "bun install",
      "./install.sh",
    ].join("\n"),
    copy: [
      "git clone https://github.com/proudhAteR/bloom.git",
      "cd bloom && bun install && ./install.sh",
    ].join("\n"),
    note: "Needs Bun on your PATH.",
  },
  {
    number: "02",
    title: "Link your petals",
    body: "Open Bloom's config and add an app, a path, and at least one mapping.",
    label: "terminal",
    code: `bloom edit
# opens ~/.config/bloom/config.json`,
    copy: "bloom edit",
    note: "Missing config? A starter one is created for you.",
  },
  {
    number: "03",
    title: "Let it bloom",
    body: "Preview a value, then apply your settings to every linked app at once.",
    label: "terminal",
    code: `bloom peek -q 'font.face'
bloom apply -f "JetBrains Mono"`,
    copy: 'bloom apply -f "JetBrains Mono"',
    note: "Override font, size, theme, or variant right from the command.",
  },
];

export const authorNote = {
  quote: "I LOVE making changes in my configs. Fonts, themes, keybindings, you name it.",
  attribution: "— the author, in the README",
};
