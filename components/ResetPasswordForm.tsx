"use client";

import { useActionState } from "react";
import { setNewPassword, type AuthState } from "@/app/auth/actions";

const field =
  "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

export default function ResetPasswordForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    setNewPassword,
    undefined,
  );

  return (
    <form action={action} className="max-w-md space-y-5">
      <div>
        <label htmlFor="password" className="text-sm font-medium">
          New password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          aria-describedby="pw-hint"
          className={field}
        />
        <p id="pw-hint" className="mt-1 text-sm text-ink-soft">
          At least 8 characters.
        </p>
      </div>
      <div>
        <label htmlFor="confirm" className="text-sm font-medium">
          Repeat new password
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          className={field}
        />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-red-800">
          {state.error}
        </p>
      )}

      <button
        disabled={pending}
        className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood disabled:opacity-60">
        {pending ? "Please wait…" : "Save new password"}
      </button>
    </form>
  );
}
