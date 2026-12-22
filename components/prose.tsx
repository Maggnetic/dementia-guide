import type { Element, ElementContent, Root } from "hast";
import GithubSlugger from "github-slugger";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { splitContacts } from "@/lib/phone";

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  return node.type === "element" ? node.children.map(textOf).join("") : "";
}

/** Gives headings ids, and turns phone numbers into links that ring them. */
function rehypeGuide() {
  return (tree: Root) => {
    const slugger = new GithubSlugger();
    const visit = (parent: Root | Element) => {
      const children = parent.children as ElementContent[];
      parent.children = children.flatMap((node): ElementContent[] => {
        if (node.type === "text") {
          return splitContacts(node.value).map((part): ElementContent => {
            const text = { type: "text" as const, value: part.text };
            return part.href
              ? {
                  type: "element",
                  tagName: "a",
                  properties: { href: part.href },
                  children: [text],
                }
              : text;
          });
        }
        if (node.type === "element") {
          if (/^h[2-4]$/.test(node.tagName)) {
            node.properties.id = slugger.slug(textOf(node));
          }
          if (node.tagName !== "a") visit(node);
        }
        return [node];
      });
    };
    visit(tree);
  };
}

export function Prose({ children }: { children: string }) {
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeGuide]}
        urlTransform={(url) => url}
      >
        {children}
      </Markdown>
    </div>
  );
}
