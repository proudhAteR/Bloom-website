export interface QuickStep {
  title: string;
  body: string;
  code?: string;
  apply?: string;
  guide: string;
  link: string;
}

export const quickSteps: readonly QuickStep[] = [
  {
    title: "Install Bloom",
    body: "Follow the guide to install Bloom on macOS or Linux and verify that it works in your terminal.",
    guide: "installation",
    link: "Open the installation guide",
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
