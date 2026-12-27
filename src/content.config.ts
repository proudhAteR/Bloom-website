import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { fetchDocs } from "./lib/github-docs";
import markdownPlugin from "./lib/docs-markdown-plugin.mjs?raw";

const source = process.env.BLOOM_DOCS_DIR;
const local = resolve(source || "../bloom/docs");
const github = source === "github" || (!source && !existsSync(local));
const directory = github ? resolve(".astro/bloom-docs") : local;

if (github) {
  await fetchDocs(directory);
} else if (!existsSync(join(directory, "index.md"))) {
  throw new Error(`Missing ${directory}/index.md. Set BLOOM_DOCS_DIR to Bloom's docs folder.`);
}

const files = glob({ pattern: "*.md", base: pathToFileURL(directory) });
const docs = defineCollection({
  loader: {
    name: "bloom-docs",
    async load(context) {
      // Astro caches rendered HTML by file contents, even when link rules change.
      const sourceKey = context.generateDigest({ directory, markdownPlugin });
      if (context.meta.get("sourceKey") !== sourceKey) context.store.clear();
      await files.load(context);
      context.meta.set("sourceKey", sourceKey);
    },
  },
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Controls sidebar and previous/next order. Lower comes first. */
    order: z.number().default(100),
    /** Sidebar section. Groups appear in the order of their first doc. */
    group: z.string().default("Guides"),
    /** Drafts are hidden from the site in production. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs };
