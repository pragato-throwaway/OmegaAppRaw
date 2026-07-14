"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "../actions/subscribe";

export function SignupForm() {
  const [state, action, pending] = useActionState<SubscribeState, FormData>(
    subscribe,
    null
  );

  return (
    <form action={action} className="flex flex-col gap-3 max-w-sm">
      <div className="flex gap-2">
        <input
          type="email"
          name="email"
          placeholder="you@example.com"
          required
          className="flex-1 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors disabled:opacity-50"
        >
          {pending ? "..." : "Subscribe"}
        </button>
      </div>
      {state && (
        <p
          className={`text-sm ${state.success ? "text-green-400" : "text-red-400"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
