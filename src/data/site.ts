/**
 * Site-wide content: brand, links, navigation and ticker copy.
 * Edit this file to point buttons and links somewhere new.
 */

const repo = "https://github.com/proudhAteR/bloom";

export const site = {
  name: "Bloom",
  wordmark: "bloom",
  tagline: "One config, many petals.",
  description:
    "Bloom is a tiny, open-source CLI that keeps your fonts and themes in sync across every app you love.",
  version: "v0.0.3",
  license: "MIT",
  repo,

  links: {
    github: repo,
    readme: `${repo}#readme`,
    issues: `${repo}/issues`,
    license: `${repo}/blob/main/LICENSE`,
    // TODO: swap to "/docs" once the markdown docs pages are generated.
    docs: `${repo}#readme`,
  },

  nav: [
    { label: "Features", href: "#features" },
    { label: "Formats", href: "#formats" },
    { label: "Quick start", href: "#quickstart" },
    { label: "Open source", href: "#open-source" },
  ],

  install: [
    "git clone https://github.com/proudhAteR/bloom.git",
    "cd bloom && bun install && ./install.sh",
  ],

  ticker: [
    "MIT licensed",
    "One config, many petals",
    "JSON · Ghostty · TOML",
    "Built with Bun + TypeScript",
    "Fonts & themes in sync",
    "Open source, always",
  ],

  footer: {
    explore: [
      { label: "Features", href: "#features" },
      { label: "Formats", href: "#formats" },
      { label: "Quick start", href: "#quickstart" },
      { label: "Docs", href: `${repo}#readme` },
    ],
    project: [
      { label: "GitHub", href: repo },
      { label: "README", href: `${repo}#readme` },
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
