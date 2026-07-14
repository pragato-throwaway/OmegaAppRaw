import { db } from "../../lib/db";
import { PreferencesForm } from "../../components/preferences-form";

export const metadata = { title: "Preferences" };

export default async function PreferencesPage({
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
          This preferences link is missing a token.
        </p>
      </div>
    );
  }

  const subscriber = await db.subscriber.findUnique({
    where: { unsubToken: token },
  });

  if (!subscriber || subscriber.status === "UNSUBSCRIBED") {
    return (
      <div className="py-12">
        <h1 className="text-3xl font-bold tracking-tight text-red-400">
          Not Found
        </h1>
        <p className="mt-4 text-neutral-400">
          This link is invalid or the subscription is no longer active.
        </p>
      </div>
    );
  }

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        Subscription Preferences
      </h1>
      <p className="mt-4 text-neutral-400">
        Manage how often you hear from us.
      </p>
      <PreferencesForm token={token} currentFrequency={subscriber.frequency} />
    </div>
  );
}
