import type { Metadata } from "next";
import { LocaleLink } from "@/components/locale-link";
import { PageHero, Section } from "@/components/section";
import { PostCover } from "@/components/graphics/post-cover";
import { formatDate, getPosts } from "@/lib/blog";
import { getDict, getLocale, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("blog");

export default async function BlogPage() {
  const lang = await getLocale();
  const t = (await getDict()).blogPage;
  const posts = getPosts(lang);
  return (
    <>
      <PageHero title={t.heroTitle}>{t.heroBody}</PageHero>
      <Section>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {posts.map((post, i) => (
            <li key={post.slug} className={i === 0 ? "md:col-span-2" : undefined}>
              <LocaleLink href={`/blog/${post.slug}`} className={i === 0 ? "group grid items-center gap-6 md:grid-cols-2" : "group block"}>
                <PostCover seed={post.slug} className="aspect-video w-full rounded-sm border border-line transition-colors group-hover:border-run" />
                <div className={i === 0 ? "" : "mt-5"}>
                  <h2 className="title group-hover:underline">{post.title}</h2>
                  <p className="mt-2 text-muted">{post.summary}</p>
                  <p className="mt-3 text-sm text-muted">
                    <time dateTime={post.date}>{formatDate(post.date, lang)}</time>, {post.author}
                  </p>
                </div>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
