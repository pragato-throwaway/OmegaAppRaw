import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import { db } from "../../../lib/db";
import { getPostBySlug } from "../../../lib/posts";
import { SendForm } from "../../../components/send-form";

export const metadata = { title: "Send Newsletter" };

export default async function SendPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const authed = await isAdmin();
  if (!authed) redirect("/admin");

  const { slug } = await searchParams;
  if (!slug) redirect("/admin");

  let meta;
  try {
    const post = await getPostBySlug(slug);
    meta = post.meta;
  } catch {
    redirect("/admin");
  }

  const alreadySent = await db.sentEmail.findFirst({
    where: { postSlug: slug },
  });
  if (alreadySent) redirect("/admin");

  const subscriberCount = await db.subscriber.count({
    where: { status: "ACTIVE" },
  });

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">Send Newsletter</h1>
      <SendForm
        slug={slug}
        title={meta.title}
        subscriberCount={subscriberCount}
      />
    </div>
  );
}
