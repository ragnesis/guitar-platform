import Link from "next/link";
import { connection } from "next/server";
import { logout } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

export default async function HeaderAuth() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <>
        <Link href="/login" className="underline-offset-4 hover:underline">
          Log in
        </Link>
        <Link
          href="/signup"
          className="rounded-full bg-honey px-4 py-2 font-medium text-paper hover:brightness-95">
          Sign up
        </Link>
      </>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const name = profile?.full_name || user.email || "Account";
  const initial = name.trim().charAt(0).toUpperCase();
  const item = "block rounded-sm px-3 py-2 hover:bg-paper-deep";

  return (
    <details className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full py-1 pl-1 pr-3 hover:bg-paper-deep">
        <span
          aria-hidden
          className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-display text-paper">
          {initial}
        </span>
        <span className="max-w-32 truncate">{name}</span>
      </summary>
      <div className="absolute right-0 z-40 mt-2 w-56 rounded-lg border border-ink/15 bg-paper p-2 text-ink shadow-sm">
        <Link href="/dashboard" className={item}>
          My dashboard
        </Link>
        <Link href="/profile" className={item}>
          Profile and password
        </Link>
        {profile?.role === "admin" && (
          <Link href="/admin" className={item}>
            Tutor admin
          </Link>
        )}
        <form action={logout}>
          <button className={`${item} w-full text-left`}>Log out</button>
        </form>
      </div>
    </details>
  );
}
