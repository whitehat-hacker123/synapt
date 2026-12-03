import type { MetadataRoute } from "next";
import { customers } from "@/content/customers";
import { getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...site.nav.map((item) => item.href),
    "/contact",
    ...customers.map((c) => `/customers/${c.slug}`),
    ...getPosts().map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
