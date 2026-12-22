import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";

export type Page = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  body: string;
};

const contentDir = path.join(process.cwd(), "content");

/** Pages kept in content/*.md. Local groups live in lib/groups.ts. */
export const contentSlugs = fs
  .readdirSync(contentDir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""));

export function getPage(slug: string): Page {
  if (slug === "groups") {
    return {
      slug,
      title: "Local groups",
      description: "Cafés, choirs, day clubs and carers’ groups near you.",
      icon: "groups",
      body: "",
    };
  }
  const { data, content } = matter(
    fs.readFileSync(path.join(contentDir, `${slug}.md`), "utf8"),
  );
  for (const field of ["title", "description", "icon"]) {
    if (typeof data[field] !== "string") {
      throw new Error(`content/${slug}.md needs a "${field}" line at the top`);
    }
  }
  return {
    slug,
    title: data.title,
    description: data.description,
    icon: data.icon,
    body: content,
  };
}

/** The "## " headings, for the "On this page" list. */
export function getSections(body: string) {
  const slugger = new GithubSlugger();
  return body
    .split("\n")
    .map((line) => /^(#{2,4}) (.+)$/.exec(line))
    .filter((m) => m !== null)
    .map((m) => ({ level: m[1].length, text: m[2], id: slugger.slug(m[2]) }))
    .filter((s) => s.level === 2);
}
