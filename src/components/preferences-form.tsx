"use client";

import { useActionState } from "react";
import {
  updatePreferences,
  type PreferencesState,
} from "../actions/preferences";

export function PreferencesForm({
  token,
  currentFrequency,
}: {
  token: string;
  currentFrequency: string;
}) {
  const [state, action, pending] = useActionState<PreferencesState, FormData>(
    updatePreferences,
    null
  );

  return (
    <form action={action} className="mt-8 max-w-sm space-y-6">
      <input type="hidden" name="token" value={token} />

      <fieldset>
        <legend className="text-sm font-medium text-neutral-300">
          Email frequency
        </legend>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="frequency"
              value="EVERY_POST"
              defaultChecked={currentFrequency === "EVERY_POST"}
              className="accent-blue-500"
            />
            <span className="text-sm text-neutral-300">
              Every post &mdash; get each new issue as it&apos;s published
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="frequency"
              value="WEEKLY"
              defaultChecked={currentFrequency === "WEEKLY"}
              className="accent-blue-500"
            />
            <span className="text-sm text-neutral-300">
              Weekly digest &mdash; one email per week with all new posts
            </span>
          </label>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors disabled:opacity-50"
      >
        {pending ? "Saving..." : "Save preferences"}
      </button>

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
