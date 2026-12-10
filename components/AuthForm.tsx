"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const isSignup = mode === "signup";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    if (!email.includes("@")) return setError("Enter a valid email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");

    setError("");
    router.push("/dashboard"); // fake: real auth comes in Phase 3
  }

  const input =
    "w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 outline-none focus:border-amber-400";

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-bold">{isSignup ? "Create your account" : "Welcome back"}</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        {isSignup && <input name="name" placeholder="Full name" className={input} />}
        <input name="email" type="email" placeholder="Email" className={input} />
        <input name="password" type="password" placeholder="Password" className={input} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button className="w-full rounded-full bg-amber-400 py-3 font-semibold text-black hover:bg-amber-300">
          {isSignup ? "Sign up" : "Log in"}
        </button>
      </form>
      <p className="mt-6 text-sm text-neutral-400">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link href={isSignup ? "/login" : "/signup"} className="text-amber-400 hover:underline">
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}