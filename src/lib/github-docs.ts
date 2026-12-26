import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

const listing = "https://api.github.com/repos/proudhAteR/bloom/contents/docs?ref=main";
const markdown = /^[a-z0-9][a-z0-9-]*\.md$/;

interface GitHubFile {
  name: string;
  type: string;
  download_url: string;
}

async function request(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) {
    throw new Error(
      `Bloom docs request failed (HTTP ${response.status}) for ${url}. Check bloom/main/docs or set BLOOM_DOCS_DIR to a local docs folder.`,
    );
  }
  return response;
}

/** Populate Astro's ignored build directory with just the published Markdown. */
export async function fetchDocs(directory: string) {
  const entries: GitHubFile[] = await (await request(listing)).json();
  const files = entries.filter(file => file.type === "file" && markdown.test(file.name));
  if (!files.some(file => file.name === "index.md")) {
    throw new Error("Expected docs/index.md on Bloom's main branch.");
  }

  const pages = await Promise.all(files.map(async file => ({
    name: file.name,
    body: await (await request(file.download_url)).text(),
  })));

  await mkdir(directory, { recursive: true });
  for (const page of pages) {
    await writeFile(join(directory, page.name), page.body);
  }
  // Cached builds must drop pages that were renamed or removed upstream.
  for (const name of await readdir(directory)) {
    if (markdown.test(name) && !pages.some(page => page.name === name)) {
      await unlink(join(directory, name));
    }
  }
}
