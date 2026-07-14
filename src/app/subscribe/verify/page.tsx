import Link from "next/link";
import { db } from "../../../lib/db";

export const metadata = { title: "Verify Subscription" };

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className="py-12">
        <h1 className="text-3xl font-bold tracking-tight text-red-400">
          Invalid Link
        </h1>
        <p className="mt-4 text-neutral-400">
          This verification link is missing a token.
        </p>
      </div>
    );
  }

  const subscriber = await db.subscriber.findUnique({
    where: { verifyToken: token },
  });

  if (!subscriber) {
    return (
      <div className="py-12">
        <h1 className="text-3xl font-bold tracking-tight text-red-400">
          Invalid or Expired Link
        </h1>
        <p className="mt-4 text-neutral-400">
          This verification link has already been used or is invalid. If you
          already verified, you&apos;re all set!
        </p>
      </div>
    );
  }

  await db.subscriber.update({
    where: { id: subscriber.id },
    data: {
      status: "ACTIVE",
      verifiedAt: new Date(),
      verifyToken: null,
    },
  });

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight text-green-400">
        You&apos;re subscribed!
      </h1>
      <p className="mt-4 text-neutral-400">
        Your email has been verified. You&apos;ll receive new posts as soon as
        they&apos;re published.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm text-blue-400 hover:text-blue-300"
      >
        &larr; Back to home
      </Link>
    </div>
  );
}
