import Link from "next/link";
import { db } from "../../lib/db";

export const metadata = { title: "Unsubscribe" };

export default async function UnsubscribePage({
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
          This unsubscribe link is missing a token.
        </p>
      </div>
    );
  }

  const subscriber = await db.subscriber.findUnique({
    where: { unsubToken: token },
  });

  if (!subscriber) {
    return (
      <div className="py-12">
        <h1 className="text-3xl font-bold tracking-tight text-red-400">
          Invalid Link
        </h1>
        <p className="mt-4 text-neutral-400">
          This unsubscribe link is not valid.
        </p>
      </div>
    );
  }

  if (subscriber.status !== "UNSUBSCRIBED") {
    await db.subscriber.update({
      where: { id: subscriber.id },
      data: {
        status: "UNSUBSCRIBED",
        unsubscribedAt: new Date(),
      },
    });
  }

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        You&apos;ve been unsubscribed
      </h1>
      <p className="mt-4 text-neutral-400">
        You won&apos;t receive any more emails from us. If this was a mistake,
        you can always re-subscribe.
      </p>
      <Link
        href="/subscribe"
        className="mt-6 inline-block text-sm text-blue-400 hover:text-blue-300"
      >
        Re-subscribe &rarr;
      </Link>
    </div>
  );
}
