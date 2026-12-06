import type { MetadataRoute } from "next";
import { customers } from "@/content/customers";
import { defaultLocale, locales } from "@/i18n/config";
import { getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...site.nav,
    "/contact",
    ...customers[defaultLocale].map((c) => `/customers/${c.slug}`),
    ...getPosts(defaultLocale).map((p) => `/blog/${p.slug}`),
  ];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(locales.map((lang) => [lang, `${site.url}/${lang}${path}`]));
    return locales.map((lang) => ({ url: languages[lang], alternates: { languages } }));
  });
}
