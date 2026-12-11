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

  const input =
    "w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 outline-none focus:border-amber-400";

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-bold">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <form action={action} className="mt-8 space-y-4">
        {next && <input type="hidden" name="next" value={next} />}
        {isSignup && (
          <input
            name="name"
            placeholder="Full name"
            autoComplete="name"
            className={input}
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          autoComplete="email"
          className={input}
        />
        <input
          name="password"
          type="password"
          placeholder={isSignup ? "Password (8+ characters)" : "Password"}
          autoComplete={isSignup ? "new-password" : "current-password"}
          className={input}
        />
        {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
        {state?.message && (
          <p className="text-sm text-green-400">{state.message}</p>
        )}
        <button
          disabled={pending}
          className="w-full rounded-full bg-amber-400 py-3 font-semibold text-black hover:bg-amber-300 disabled:opacity-60">
          {pending ? "Please wait…" : isSignup ? "Sign up" : "Log in"}
        </button>
      </form>
      <p className="mt-6 text-sm text-neutral-400">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="text-amber-400 hover:underline">
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
