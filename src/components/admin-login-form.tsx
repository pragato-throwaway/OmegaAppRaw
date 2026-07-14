"use client";

import { useActionState } from "react";
import { adminLogin } from "../actions/admin-login";

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLogin, null);

  return (
    <form action={action} className="mt-8 max-w-sm space-y-4">
      <div>
        <label htmlFor="secret" className="block text-sm text-neutral-400">
          Admin secret
        </label>
        <input
          id="secret"
          type="password"
          name="secret"
          required
          className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm text-neutral-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors disabled:opacity-50"
      >
        {pending ? "..." : "Log in"}
      </button>
      {state?.error && (
        <p className="text-sm text-red-400">{state.error}</p>
      )}
    </form>
  );
}
