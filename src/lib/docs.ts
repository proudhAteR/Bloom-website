import { getCollection, type CollectionEntry } from "astro:content";

export type DocEntry = CollectionEntry<"docs">;

export interface DocGroup {
  name: string;
  items: DocEntry[];
}

/** Docs index lives at /docs/; every other doc gets its own trailing-slash URL. */
export function docHref(id: string): string {
  if (id === "index") return "/docs/";
  return `/docs/${id.replace(/\/index$/, "")}/`;
}

/** Published docs, in sidebar order. */
export async function getDocs(): Promise<DocEntry[]> {
  const docs = await getCollection("docs", ({ data }) => !data.draft);
  return docs.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

/** Group docs for the sidebar, keeping the order in which groups first appear. */
export function groupDocs(docs: DocEntry[]): DocGroup[] {
  const groups = new Map<string, DocEntry[]>();

  for (const doc of docs) {
    const name = doc.data.group;
    const items = groups.get(name) ?? [];
    items.push(doc);
    groups.set(name, items);
  }

  return [...groups.entries()].map(([name, items]) => ({ name, items }));
}
