"use client";

import { useActionState } from "react";
import { updateName, type AuthState } from "@/app/auth/actions";

export default function ProfileNameForm({
  currentName,
}: {
  currentName: string;
}) {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    updateName,
    undefined,
  );

  return (
    <form action={action} className="max-w-md space-y-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Your name
        </label>
        <input
          id="name"
          name="name"
          defaultValue={currentName}
          autoComplete="name"
          className="mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink"
        />
      </div>
      {state?.error && (
        <p role="alert" className="text-sm text-red-800">
          {state.error}
        </p>
      )}
      {state?.message && (
        <p role="status" className="text-sm text-green-900">
          {state.message}
        </p>
      )}
      <button
        disabled={pending}
        className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood disabled:opacity-60">
        {pending ? "Saving…" : "Save name"}
      </button>
    </form>
  );
}
