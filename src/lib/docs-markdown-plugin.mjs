/**
 * Wraps every Markdown code block in a terminal-style frame with a language
 * label and a copy button. Runs once at build time through Sätteri's HAST
 * plugin pipeline, so every doc gets it automatically — no imports or markup
 * needed in the Markdown files.
 */
import { defineHastPlugin } from "satteri";
import { site } from "../data/site.ts";

const COPY_ICON = {
  type: "element",
  tagName: "svg",
  properties: {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: 12,
    height: 12,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ariaHidden: "true",
  },
  children: [
    {
      type: "element",
      tagName: "rect",
      properties: { width: 14, height: 14, x: 8, y: 8 },
      children: [],
    },
    {
      type: "element",
      tagName: "path",
      properties: {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
      },
      children: [],
    },
  ],
};

function readLanguage(node) {
  const code = node.children?.find(
    (child) => child.type === "element" && child.tagName === "code",
  );
  const classes = [
    ...(Array.isArray(node.properties?.className) ? node.properties.className : []),
    ...(Array.isArray(code?.properties?.className) ? code.properties.className : []),
  ];

  for (const value of classes) {
    const match = /^language-(.+)$/.exec(String(value));
    if (match) return match[1];
  }

  if (node.properties?.dataLanguage) return String(node.properties.dataLanguage);
  return "code";
}

function element(tagName, properties, children = []) {
  return { type: "element", tagName, properties, children };
}

function text(value) {
  return { type: "text", value };
}

export const docsHastPlugin = defineHastPlugin({
  name: "bloom-docs",
  element: {
    filter: ["pre", "table", "a"],
    visit(node, ctx) {
      // Bloom uses relative Markdown links so GitHub can follow them too.
      if (node.tagName === "a") {
        const href = node.properties?.href;
        if (typeof href === "string") {
          const url = href
            .replace(/^\.\.\/LICENSE(?=[?#]|$)/, site.links.license)
            .replace(/^(?:\.\/)?([\w-]+)\.md(?=[?#]|$)/, (_, slug) =>
              slug === "index" ? "/docs/" : `/docs/${slug}/`,
            );
          if (url !== href) {
            ctx.replaceNode(node, element("a", { ...node.properties, href: url }, node.children));
          }
        }
        return;
      }

      if (node.tagName === "table") {
        // Wrap the original table so Sätteri can also rewrite links inside it.
        ctx.wrapNode(
          node,
          element("div", { className: ["table-scroll"], tabIndex: 0, role: "group", ariaLabel: "Scrollable table" }),
        );
        return;
      }

      const hasCode = node.children?.some(
        (child) => child.type === "element" && child.tagName === "code",
      );
      if (!hasCode) return;

      const language = readLanguage(node);

      const bar = element("div", { className: ["code-frame-bar"] }, [
        element("span", { className: ["code-frame-dots"], ariaHidden: "true" }, [
          element("i", {}, []),
          element("i", {}, []),
          element("i", {}, []),
        ]),
        element("span", { className: ["code-frame-lang"] }, [text(language)]),
        element(
          "button",
          {
            type: "button",
            className: ["code-frame-copy"],
            dataCopy: "",
            ariaLabel: `Copy ${language} snippet to clipboard`,
          },
          [
            COPY_ICON,
            element("span", { dataCopyLabel: "true", ariaLive: "polite" }, [text("Copy")]),
          ],
        ),
      ]);

      ctx.replaceNode(node, element("div", { className: ["code-frame"], dataCodeFrame: "" }, [bar, node]));
    },
  },
});
