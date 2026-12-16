"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, signup, type AuthState } from "@/app/auth/actions";

export default function AuthForm({
  mode,
  next,
}: {
  mode: "login" | "signup";
  next?: string;
}) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState<AuthState, FormData>(
    isSignup ? signup : login,
    undefined,
  );

  const field =
    "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
      <div>
        <h1 className="font-display text-4xl sm:text-5xl">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-4 max-w-sm text-lg text-ink-soft">
          {isSignup
            ? "Free to join. You only pay for the courses you choose."
            : "Log in to pick up where you stopped."}
        </p>
      </div>

      <form action={action} className="max-w-md space-y-5">
        {next && <input type="hidden" name="next" value={next} />}
        {isSignup && (
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Full name
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              className={field}
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            aria-describedby={isSignup ? "password-hint" : undefined}
            className={field}
          />
          {isSignup && (
            <p id="password-hint" className="mt-1 text-sm text-ink-soft">
              At least 8 characters.
            </p>
          )}
          {!isSignup && (
            <p className="mt-2 text-sm">
              <Link
                href="/forgot-password"
                className="text-honey-ink underline underline-offset-4">
                Forgot your password?
              </Link>
            </p>
          )}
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
          {pending ? "Please wait…" : isSignup ? "Sign up" : "Log in"}
        </button>

        <p className="text-sm text-ink-soft">
          {isSignup ? "Already have an account? " : "New here? "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="text-honey-ink underline underline-offset-4">
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </div>
  );
}
