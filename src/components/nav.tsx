import Link from "next/link";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Newsletter";

export function Nav() {
  return (
    <header className="border-b border-neutral-800">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {siteName}
        </Link>
        <div className="flex gap-6 text-sm text-neutral-400">
          <Link href="/posts" className="hover:text-neutral-100 transition-colors">
            Posts
          </Link>
          <Link href="/subscribe" className="hover:text-neutral-100 transition-colors">
            Subscribe
          </Link>
        </div>
      </nav>
    </header>
  );
}
