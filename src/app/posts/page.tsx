import { getAllPosts } from "../../lib/posts";
import { PostCard } from "../../components/post-card";

export const metadata = { title: "Posts" };

export default async function PostsPage() {
  const posts = await getAllPosts();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">All Posts</h1>
      <div className="mt-8 divide-y divide-neutral-800">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
