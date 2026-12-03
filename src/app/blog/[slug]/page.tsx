import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PostCover } from "@/components/graphics/post-cover";
import { formatDate, getPost, getPosts } from "@/lib/blog";

// Every URL is generated at build time, so the instant-navigation check is turned off.
export const instant = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="frame py-16 sm:py-24">
      <div className="mx-auto max-w-[68ch]">
        <h1 className="heading">{post.title}</h1>
        <p className="mt-4 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.author}
        </p>
        <PostCover seed={post.slug} className="mt-8 aspect-video w-full rounded-sm border border-line" />
        <div className="prose-post mt-10">
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </div>
        <Link href="/blog" className="btn btn-ghost mt-12">Back to all posts</Link>
      </div>
    </article>
  );
}
