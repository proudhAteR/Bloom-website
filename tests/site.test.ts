import { expect, test } from "bun:test";
import { markdownToHtml } from "satteri";
import { quickSteps } from "../src/data/quickstart";
import { docsHastPlugin } from "../src/lib/docs-markdown-plugin.mjs";

test("scrollable tables preserve rewritten documentation links", async () => {
  const markdown = [
    "| Setting |",
    "| --- |",
    "| [Supported lines](./supported-formats.md#supported-lines) |",
  ].join("\n");

  const { html } = await markdownToHtml(markdown, { hastPlugins: [docsHastPlugin] });

  expect(html).toMatch(/<div class="table-scroll"[^>]*><table>/);
  expect(html).toContain('<td><a href="/docs/supported-formats/#supported-lines">Supported lines</a></td>');
});

const assets = ".cloudflare/output/v1/workers/default/assets";

test("quick start links to releases and keeps the installation guide in the card footer", async () => {
  const actions: string[] = [];
  let step = 0;
  await new HTMLRewriter()
    .on("#quickstart li", { element() { step++; } })
    .on("#quickstart a, #quickstart pre", {
      element(node) {
        if (step === 1) actions.push(node.getAttribute("href") ?? node.tagName);
      },
    })
    .on("#quickstart footer a", {
      element(node) {
        if (step === 1) expect(node.getAttribute("href")).toBe("/docs/installation/");
      },
    })
    .transform(new Response(Bun.file(`${assets}/index.html`)))
    .text();

  expect(actions).toEqual(["https://github.com/proudhAteR/bloom/releases", "/docs/installation/"]);
});

test("quick start keeps the read and write commands separate", () => {
  expect(quickSteps.map((step) => step.code)).toEqual([
    undefined,
    "bloom edit",
    "bloom peek -q 'font.face'",
  ]);
  expect(quickSteps.at(-1)?.apply).toBe("bloom apply");
});

test("built pages have unique IDs and working internal links", async () => {
  const origin = "https://bloom.proudhater.win";
  const pages = new Map<string, Set<string>>();
  const links: { from: string; url: URL }[] = [];

  for await (const file of new Bun.Glob("**/index.html").scan(assets)) {
    const from = "/" + file.slice(0, -"index.html".length);
    const ids = new Set<string>();
    pages.set(from, ids);
    const html = Bun.file(`${assets}/${file}`);
    await new HTMLRewriter()
      .on("[id]", {
        element(node) {
          const id = node.getAttribute("id")!;
          expect(ids.has(id), `Duplicate #${id} on ${from}`).toBe(false);
          ids.add(id);
        },
      })
      .on("a[href]", {
        element(node) {
          const url = new URL(node.getAttribute("href")!, origin + from);
          if (url.origin === origin) links.push({ from, url });
        },
      })
      .transform(new Response(html))
      .text();
  }

  expect(pages.has("/")).toBe(true);
  expect(pages.has("/docs/")).toBe(true);
  expect(links.length).toBeGreaterThan(0);
  for (const { from, url } of links) {
    const ids = pages.get(url.pathname);
    const message = `Broken link from ${from} to ${url.pathname}${url.hash}`;
    expect(ids, message).toBeDefined();
    if (url.hash) expect(ids?.has(decodeURIComponent(url.hash.slice(1))), message).toBe(true);
  }
});
