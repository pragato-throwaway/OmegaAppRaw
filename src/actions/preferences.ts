"use server";

import { db } from "../lib/db";

export type PreferencesState = {
  success: boolean;
  message: string;
} | null;

export async function updatePreferences(
  _prev: PreferencesState,
  formData: FormData
): Promise<PreferencesState> {
  const token = formData.get("token") as string;
  const frequency = formData.get("frequency") as string;

  if (!token || !frequency) {
    return { success: false, message: "Missing required fields." };
  }

  if (frequency !== "EVERY_POST" && frequency !== "WEEKLY") {
    return { success: false, message: "Invalid frequency." };
  }

  const subscriber = await db.subscriber.findUnique({
    where: { unsubToken: token },
  });

  if (!subscriber) {
    return { success: false, message: "Invalid token." };
  }

  await db.subscriber.update({
    where: { id: subscriber.id },
    data: { frequency },
  });

  return { success: true, message: "Preferences updated!" };
}
