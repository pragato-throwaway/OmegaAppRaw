import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "../../../lib/posts";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = await getPostBySlug(slug);
    return { title: meta.title, description: meta.excerpt };
  } catch {
    return { title: "Post not found" };
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  let meta, content;
  try {
    const post = await getPostBySlug(slug);
    meta = post.meta;
    content = post.content;
  } catch {
    notFound();
  }

  const { content: mdxContent } = await compileMDX({
    source: content,
    options: { parseFrontmatter: false },
  });

  return (
    <article>
      <header className="mb-8">
        <time className="text-sm text-neutral-500">{meta.date}</time>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">{meta.title}</h1>
        {meta.excerpt && (
          <p className="mt-4 text-lg text-neutral-400">{meta.excerpt}</p>
        )}
      </header>
      <div className="prose prose-invert prose-neutral max-w-none">
        {mdxContent}
      </div>
    </article>
  );
}
