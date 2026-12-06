import type { Metadata } from "next";
import { LocaleLink } from "@/components/locale-link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PostCover } from "@/components/graphics/post-cover";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { defaultLocale } from "@/i18n/config";
import { alternates, getDict, getLocale } from "@/i18n/server";

// Every URL is generated at build time, so the instant-navigation check is turned off.
export const instant = false;

export function generateStaticParams() {
  // Both languages have the same slugs.
  return getPosts(defaultLocale).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(await getLocale(), slug);
  return post ? { title: post.title, description: post.summary, alternates: await alternates(`/blog/${slug}`) } : {};
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const lang = await getLocale();
  const post = getPost(lang, (await params).slug);
  if (!post) notFound();

  return (
    <article className="frame py-16 sm:py-24">
      <div className="mx-auto max-w-[68ch]">
        <h1 className="heading">{post.title}</h1>
        <p className="mt-4 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>, {post.author}
        </p>
        <PostCover seed={post.slug} className="mt-8 aspect-video w-full rounded-sm border border-line" />
        <div className="prose-post mt-10">
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </div>
        <LocaleLink href="/blog" className="btn btn-ghost mt-12">{(await getDict()).blogPage.back}</LocaleLink>
      </div>
    </article>
  );
}
