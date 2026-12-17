import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import ProfileNameForm from "@/components/ProfileNameForm";
import ChangePasswordForm from "@/components/ChangePasswordForm";
import { logout, logoutEverywhere } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Profile" };

const rowBase =
  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left";
const rowHover = " hover:bg-paper";

function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200 group-open:rotate-90"
      fill="none"
      stroke="currentColor"
      strokeWidth="2">
      <path d="m7 4 6 6-6 6" />
    </svg>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={title}>
      <h2 className="px-1 pb-2 text-sm text-ink-soft">{title}</h2>
      <div className="divide-y divide-ink/10 overflow-hidden rounded-lg border border-ink/15 bg-paper-deep">
        {children}
      </div>
    </section>
  );
}

function LinkRow({
  href,
  label,
  hint,
}: {
  href: string;
  label: string;
  hint?: string;
}) {
  return (
    <Link href={href} className={rowBase + rowHover}>
      <span>
        {label}
        {hint && <span className="block text-sm text-ink-soft">{hint}</span>}
      </span>
      <Chevron />
    </Link>
  );
}

function Expand({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group">
      <summary
        className={`${rowBase}${rowHover} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
        <span>
          {title}
          <span className="block text-sm text-ink-soft">{hint}</span>
        </span>
        <Chevron />
      </summary>
      <div className="border-t border-ink/10 px-5 py-6">{children}</div>
    </details>
  );
}

export default function ProfilePage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <Suspense
        fallback={<p className="px-6 py-12 text-ink-soft">Loading profile…</p>}>
        <ProfileContent />
      </Suspense>
    </main>
  );
}

async function ProfileContent() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/profile");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const isAdmin = profile?.role === "admin";
  const name = profile?.full_name || user.email || "Account";
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <div className="mx-auto max-w-2xl space-y-10 px-6 py-12">
      <div className="flex items-center gap-5">
        <span
          aria-hidden
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-honey font-display text-5xl font-black text-paper">
          {initial}
        </span>
        <div className="min-w-0">
          <h1 className="truncate font-display text-4xl font-black uppercase leading-none">
            {name}
          </h1>
          <p className="mt-1 truncate font-mono text-sm text-ink-soft">
            {user.email}
          </p>
          <p className="mt-2 inline-block rounded-full border border-ink/30 px-3 py-0.5 text-xs">
            {isAdmin ? "Tutor" : "Learner"}
          </p>
        </div>
      </div>

      <Group title="Account">
        <Expand title="Edit name" hint="How your name appears on the site">
          <ProfileNameForm currentName={profile?.full_name ?? ""} />
        </Expand>
        <Expand
          title="Change password"
          hint="Asks for your current password first">
          <ChangePasswordForm />
        </Expand>
      </Group>

      <Group title="Learning">
        <LinkRow
          href="/dashboard"
          label="My courses"
          hint="Pick up where you stopped"
        />
        <LinkRow
          href="/chords"
          label="Chord library"
          hint="See and hear every chord"
        />
        <div className={`${rowBase} text-ink-soft`}>
          <span>Purchase history</span>
          <span className="rounded-full border border-ink/20 px-3 py-1 text-xs">
            After payments launch
          </span>
        </div>
      </Group>

      {isAdmin && (
        <Group title="Tutor">
          <LinkRow
            href="/admin"
            label="Tutor admin"
            hint="Courses, lessons and notices"
          />
        </Group>
      )}

      <Group title="Security">
        <form action={logoutEverywhere}>
          <button className={rowBase + rowHover}>
            <span>
              Log out of all devices
              <span className="block text-sm text-ink-soft">
                Lost a phone or used a shared computer? This ends every session.
              </span>
            </span>
            <Chevron />
          </button>
        </form>
        <form action={logout}>
          <button className={rowBase + rowHover}>
            <span>Log out</span>
            <Chevron />
          </button>
        </form>
      </Group>
    </div>
  );
}
