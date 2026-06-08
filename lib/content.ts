import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type MdxDocument = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  metadata: Record<string, string>;
};

const contentRoot = path.join(process.cwd(), "content");

export function getDocument(collection: "case-studies" | "projects", slug: string) {
  const filePath = path.join(contentRoot, collection, `${slug}.mdx`);
  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);

  return {
    slug,
    title: String(data.title),
    summary: String(data.summary ?? data.description ?? ""),
    content,
    metadata: Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, String(value)])
    )
  } satisfies MdxDocument;
}

export function getAllDocuments(collection: "case-studies" | "projects") {
  const folder = path.join(contentRoot, collection);
  return fs
    .readdirSync(folder)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => getDocument(collection, file.replace(/\.mdx$/, "")));
}
