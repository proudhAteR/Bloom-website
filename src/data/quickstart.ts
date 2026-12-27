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
    number: "02",
    title: "Link your petals",
    body: "Open Bloom's config and add an app, a path, and at least one mapping.",
    label: "terminal",
    code: ['bloom edit', '# opens ~/.config/bloom/config.json'].join("\n"),
    copy: "bloom edit",
  },
  {
    number: "03",
    title: "Let it bloom",
    body: "Preview a value, then apply your settings to every linked app at once.",
    label: "terminal",
    code: ['bloom peek -q', 'font.face', `bloom apply -f "JetBrains Mono"`].join("\n"),
    copy: 'bloom apply -f "JetBrains Mono"',
    note: "Override font, size, theme, or variant right from the command.",
  },
];
