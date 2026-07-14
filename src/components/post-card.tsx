import Link from "next/link";
import type { PostMeta } from "../lib/posts";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block py-6">
        <time className="text-sm text-neutral-500">{post.date}</time>
        <h2 className="mt-1 text-xl font-semibold group-hover:text-blue-400 transition-colors">
          {post.title}
        </h2>
        <p className="mt-2 text-neutral-400 line-clamp-2">{post.excerpt}</p>
      </Link>
    </article>
  );
}
