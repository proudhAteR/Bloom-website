# Bloom website

## Cloudflare deployment

Run `bun install` to install the project’s Cloudflare CLI. If needed, run `bunx cf auth login` with the Cloudflare account that manages `proudhater.win`.

Run `bun run deploy --dry-run` to build and check the upload without publishing. Run `bun run deploy` to publish. Both commands fetch the docs from Bloom’s GitHub main branch, even when a local checkout exists.

The Astro Cloudflare adapter writes the build to `.cloudflare/output/v1/`. The deploy script runs `cf deploy --prebuilt` to publish that build to the `bloom-website` Worker. The Worker name and custom domain [bloom.proudhater.win](https://bloom.proudhater.win) are configured in `cloudflare.config.ts`.

## Shared documentation

Edit Markdown in the [Bloom CLI repository](https://github.com/proudhAteR/bloom/tree/main/docs). The website owns the layout and navigation. Astro reads the Markdown directly from `../bloom/docs/` when the two projects are siblings. To use a different checkout, set `BLOOM_DOCS_DIR` to its docs directory.

Keep pages in the same directory as `index.md`. Use lowercase, hyphenated filenames and relative links such as `[Backups](./how-apply-works.md#backups)`. These work on GitHub and become site links during rendering. Copy the frontmatter from an existing page and adjust `title`, `description`, `group` and `order`. Set `draft: true` to hide a page.

Without a sibling checkout, Astro uses the GitHub Contents API over HTTPS to list `docs/` on Bloom’s `main` branch and download the Markdown into `.astro/bloom-docs/`. This generated directory is ignored by Git. Run `BLOOM_DOCS_DIR=github bun run build` to force the GitHub path even with a local checkout. No Git clone, SDK or browser requests are needed. A failed request stops the build. Publish changes to Bloom first, then rebuild the website to update the static pages. A push to Bloom alone does not trigger a website deployment.

## Local development

Run `bun install`, then `bun run astro dev --background`. Open `http://localhost:4321/docs/`. Use `bun run astro dev stop` to stop the server and `bun run build` to generate the static site in `.cloudflare/output/v1/workers/default/assets/`.

## Verify changes

Run `bun run check` to rebuild the site, check TypeScript files, and test the generated pages for broken internal links, missing anchors, and quick-start command regressions. Use `BLOOM_DOCS_DIR=github bun run check` to check against the published docs before deploying.
