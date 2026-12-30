export interface QuickStep {
  title: string;
  body: string;
  code: string;
  apply?: string;
  guide: string;
  link: string;
}

export function quickSteps(install: string): QuickStep[] {
  return [
    {
      title: "Install with Homebrew",
      body: "On macOS or Linux, review the formula linked in the guide before installing. Skip the second line if Homebrew doesn’t support “brew trust”.",
      code: install,
      guide: "installation",
      link: "Installation and updates",
    },
    {
      title: "Link an app",
      body: "Open Bloom’s config. Set a font, replace the blank petal with a mapping to an existing app file, then save and close the editor.",
      code: "bloom edit",
      guide: "configuration",
      link: "See a complete config",
    },
    {
      title: "Check and apply",
      body: "Run the first command to see your saved font. If it looks right, run the second to update every linked app.",
      code: "bloom peek -q 'font.face'",
      apply: "bloom apply",
      guide: "how-apply-works",
      link: "How writes and backups work",
    },
  ];
}
