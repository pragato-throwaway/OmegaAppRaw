import Link from "next/link";
import { isAdmin } from "../../lib/auth";
import { db } from "../../lib/db";
import { getAllPosts } from "../../lib/posts";
import { AdminLoginForm } from "../../components/admin-login-form";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const authed = await isAdmin();

  if (!authed) {
    return (
      <div className="py-12">
        <h1 className="text-3xl font-bold tracking-tight">Admin</h1>
        <p className="mt-4 text-neutral-400">
          Enter the admin secret to continue.
        </p>
        <AdminLoginForm />
      </div>
    );
  }

  const [activeCount, pendingCount, totalCount, posts, sentEmails] =
    await Promise.all([
      db.subscriber.count({ where: { status: "ACTIVE" } }),
      db.subscriber.count({ where: { status: "PENDING" } }),
      db.subscriber.count(),
      getAllPosts(),
      db.sentEmail.findMany({ orderBy: { sentAt: "desc" } }),
    ]);

  const sentSlugs = new Set(sentEmails.map((s) => s.postSlug));

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-neutral-800 p-4">
          <p className="text-sm text-neutral-500">Active</p>
          <p className="mt-1 text-2xl font-semibold text-green-400">
            {activeCount}
          </p>
        </div>
        <div className="rounded-lg border border-neutral-800 p-4">
          <p className="text-sm text-neutral-500">Pending</p>
          <p className="mt-1 text-2xl font-semibold text-yellow-400">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-lg border border-neutral-800 p-4">
          <p className="text-sm text-neutral-500">Total</p>
          <p className="mt-1 text-2xl font-semibold">{totalCount}</p>
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Posts</h2>
      <div className="mt-4 divide-y divide-neutral-800">
        {posts.map((post) => (
          <div
            key={post.slug}
            className="flex items-center justify-between py-4"
          >
            <div>
              <p className="font-medium">{post.title}</p>
              <p className="text-sm text-neutral-500">{post.date}</p>
            </div>
            {sentSlugs.has(post.slug) ? (
              <span className="text-sm text-neutral-500">Sent</span>
            ) : (
              <Link
                href={`/admin/send?slug=${post.slug}`}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
              >
                Send
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
