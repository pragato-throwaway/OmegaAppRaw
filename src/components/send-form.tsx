"use client";

import { useActionState } from "react";
import { sendNewsletter, type SendState } from "../actions/send-newsletter";

export function SendForm({
  slug,
  title,
  subscriberCount,
}: {
  slug: string;
  title: string;
  subscriberCount: number;
}) {
  const [state, action, pending] = useActionState<SendState, FormData>(
    sendNewsletter,
    null
  );

  return (
    <form action={action} className="mt-8">
      <input type="hidden" name="slug" value={slug} />

      <div className="rounded-lg border border-neutral-800 p-6">
        <p className="text-neutral-400">
          You are about to send <strong className="text-neutral-100">&ldquo;{title}&rdquo;</strong> to{" "}
          <strong className="text-neutral-100">{subscriberCount}</strong> active
          subscriber{subscriberCount !== 1 ? "s" : ""}.
        </p>
        <p className="mt-2 text-sm text-neutral-500">
          This cannot be undone.
        </p>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors disabled:opacity-50"
        >
          {pending ? "Sending..." : "Confirm & Send"}
        </button>
        <a
          href="/admin"
          className="rounded-lg border border-neutral-700 px-6 py-3 text-sm font-medium text-neutral-300 hover:border-neutral-500 transition-colors"
        >
          Cancel
        </a>
      </div>

      {state && !state.success && (
        <p className="mt-4 text-sm text-red-400">{state.message}</p>
      )}
    </form>
  );
}
