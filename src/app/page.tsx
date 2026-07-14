import Link from "next/link";
import { getAllPosts } from "../lib/posts";
import { PostCard } from "../components/post-card";
import { SignupForm } from "../components/signup-form";

export default async function HomePage() {
  const posts = await getAllPosts();
  const recentPosts = posts.slice(0, 3);

  return (
    <div>
      <section className="py-12">
        <h1 className="text-5xl font-bold tracking-tight">
          {process.env.NEXT_PUBLIC_SITE_NAME ?? "My Newsletter"}
        </h1>
        <p className="mt-4 text-xl text-neutral-400 max-w-xl">
          Thoughtful writing delivered to your inbox. Subscribe to get every new
          post as soon as it&apos;s published.
        </p>
        <div className="mt-8">
          <SignupForm />
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Recent Posts</h2>
          <Link
            href="/posts"
            className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="mt-4 divide-y divide-neutral-800">
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
