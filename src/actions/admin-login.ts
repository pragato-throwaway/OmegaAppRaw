"use server";

import { redirect } from "next/navigation";
import { setAdminCookie } from "../lib/auth";

const ADMIN_SECRET = process.env.ADMIN_SECRET ?? "";

export async function adminLogin(
  _prev: { error: string } | null,
  formData: FormData
): Promise<{ error: string } | null> {
  const secret = formData.get("secret") as string;

  if (!secret || secret !== ADMIN_SECRET) {
    return { error: "Invalid secret." };
  }

  await setAdminCookie();
  redirect("/admin");
}
