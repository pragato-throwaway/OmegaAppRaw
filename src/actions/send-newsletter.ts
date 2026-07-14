"use server";

import { redirect } from "next/navigation";
import { remark } from "remark";
import html from "remark-html";
import { isAdmin } from "../lib/auth";
import { db } from "../lib/db";
import { getPostBySlug } from "../lib/posts";
import { sendNewsletterEmail } from "../lib/email";

export type SendState = {
  success: boolean;
  message: string;
} | null;

export async function sendNewsletter(
  _prev: SendState,
  formData: FormData
): Promise<SendState> {
  const authed = await isAdmin();
  if (!authed) {
    return { success: false, message: "Unauthorized." };
  }

  const slug = formData.get("slug") as string;
  if (!slug) {
    return { success: false, message: "Missing post slug." };
  }

  const alreadySent = await db.sentEmail.findFirst({ where: { postSlug: slug } });
  if (alreadySent) {
    return { success: false, message: "This post has already been sent." };
  }

  let meta, content;
  try {
    const post = await getPostBySlug(slug);
    meta = post.meta;
    content = post.content;
  } catch {
    return { success: false, message: "Post not found." };
  }

  const result = await remark().use(html).process(content);
  const htmlContent = result.toString();

  const subscribers = await db.subscriber.findMany({
    where: { status: "ACTIVE" },
  });

  if (subscribers.length === 0) {
    return { success: false, message: "No active subscribers." };
  }

  for (const subscriber of subscribers) {
    await sendNewsletterEmail(
      subscriber.email,
      meta.title,
      htmlContent,
      subscriber.unsubToken
    );
  }

  await db.sentEmail.create({
    data: {
      postSlug: slug,
      recipientCount: subscribers.length,
    },
  });

  redirect("/admin");
}
