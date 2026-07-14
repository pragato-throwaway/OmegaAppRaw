"use server";

import { z } from "zod";
import { db } from "../lib/db";
import { generateToken } from "../lib/tokens";
import { sendVerificationEmail } from "../lib/email";

const schema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export type SubscribeState = {
  success: boolean;
  message: string;
} | null;

export async function subscribe(
  _prev: SubscribeState,
  formData: FormData
): Promise<SubscribeState> {
  const parsed = schema.safeParse({ email: formData.get("email") });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0].message };
  }

  const { email } = parsed.data;

  const existing = await db.subscriber.findUnique({ where: { email } });

  if (existing) {
    if (existing.status === "ACTIVE") {
      return { success: true, message: "You're already subscribed!" };
    }

    if (existing.status === "PENDING") {
      const token = generateToken();
      await db.subscriber.update({
        where: { email },
        data: { verifyToken: token },
      });
      await sendVerificationEmail(email, token);
      return {
        success: true,
        message: "We resent your verification email. Check your inbox!",
      };
    }

    if (existing.status === "UNSUBSCRIBED") {
      const token = generateToken();
      await db.subscriber.update({
        where: { email },
        data: {
          status: "PENDING",
          verifyToken: token,
          unsubscribedAt: null,
        },
      });
      await sendVerificationEmail(email, token);
      return {
        success: true,
        message: "Welcome back! Check your email to re-verify.",
      };
    }
  }

  const token = generateToken();
  await db.subscriber.create({
    data: {
      email,
      verifyToken: token,
    },
  });
  await sendVerificationEmail(email, token);

  return {
    success: true,
    message: "Check your email to verify your subscription!",
  };
}
