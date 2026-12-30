/**
 * Site-wide content: brand, links and navigation.
 * Edit this file to point buttons and links somewhere new.
 */

const repo = "https://github.com/proudhAteR/bloom";

export const site = {
  name: "Bloom",
  wordmark: "bloom",
  tagline: "One config, many petals.",
  description:
    "Set your font or theme in one place. Bloom is an open-source command-line tool that applies your settings across apps.",
  license: "MIT",
  repo,

  links: {
    github: repo,
    releases: `${repo}/releases`,
    readme: `${repo}#readme`,
    issues: `${repo}/issues`,
    license: `${repo}/blob/main/LICENSE`,
    docs: "/docs/",
  },

  footer: {
    explore: [
      { label: "Features", href: "/#features" },
      { label: "Formats", href: "/#formats" },
      { label: "Quick start", href: "/#quickstart" },
      { label: "Docs", href: "/docs/" },
    ],
    project: [
      { label: "GitHub", href: repo },
      { label: "Issues", href: `${repo}/issues` },
      { label: "License", href: `${repo}/blob/main/LICENSE` },
    ],
    builtWith: [
      { label: "Bun", href: "https://bun.sh" },
      { label: "TypeScript", href: "https://www.typescriptlang.org" },
      { label: "Astro", href: "https://astro.build" },
    ],
  },
} as const;
