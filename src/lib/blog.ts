import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/config";

const root = path.join(process.cwd(), "src/content/blog");

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  author: string;
  content: string;
};

export function getPosts(lang: Locale): Post[] {
  const dir = path.join(root, lang);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return { ...(data as Omit<Post, "slug" | "content">), slug: file.replace(/\.md$/, ""), content };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPost = (lang: Locale, slug: string) => getPosts(lang).find((post) => post.slug === slug);

export const formatDate = (iso: string, lang: Locale) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
};
