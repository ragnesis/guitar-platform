import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import ProfileNameForm from "@/components/ProfileNameForm";
import ChangePasswordForm from "@/components/ChangePasswordForm";
import { logoutEverywhere } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Profile" };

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

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[14rem_1fr]">
      <div>
        <h1 className="font-display text-4xl">Profile</h1>
        <nav
          aria-label="Profile sections"
          className="mt-6 flex gap-4 text-sm lg:flex-col lg:gap-2">
          <a href="#details" className="underline-offset-4 hover:underline">
            Details
          </a>
          <a href="#password" className="underline-offset-4 hover:underline">
            Password
          </a>
          <a href="#security" className="underline-offset-4 hover:underline">
            Security
          </a>
        </nav>
      </div>

      <div className="max-w-2xl space-y-14">
        <section id="details" aria-labelledby="details-title">
          <h2 id="details-title" className="font-display text-2xl">
            Details
          </h2>
          <dl className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
            <div className="py-3">
              <dt className="text-sm text-ink-soft">Email</dt>
              <dd className="mt-1 break-all">{user.email}</dd>
            </div>
            <div className="py-3">
              <dt className="text-sm text-ink-soft">Account type</dt>
              <dd className="mt-1">
                {profile?.role === "admin" ? "Tutor" : "Learner"}
              </dd>
            </div>
          </dl>
          <div className="mt-6">
            <ProfileNameForm currentName={profile?.full_name ?? ""} />
          </div>
        </section>

        <section id="password" aria-labelledby="password-title">
          <h2 id="password-title" className="font-display text-2xl">
            Password
          </h2>
          <p className="mt-2 max-w-md text-ink-soft">
            For your safety, enter your current password first.
          </p>
          <div className="mt-6">
            <ChangePasswordForm />
          </div>
        </section>

        <section id="security" aria-labelledby="security-title">
          <h2 id="security-title" className="font-display text-2xl">
            Security
          </h2>
          <p className="mt-2 max-w-md text-ink-soft">
            Lost a phone, or used a shared computer? This logs you out
            everywhere, including this device.
          </p>
          <form action={logoutEverywhere} className="mt-6">
            <button className="rounded-full border border-ink/30 px-6 py-3 font-medium hover:border-ink">
              Log out of all devices
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
