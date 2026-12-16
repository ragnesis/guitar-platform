import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export const metadata: Metadata = { title: "Choose a new password" };

export default function ResetPasswordPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl">
            Choose a new password
          </h1>
          <p className="mt-4 max-w-sm text-lg text-ink-soft">
            Pick something you have not used elsewhere. You will be logged in
            afterwards.
          </p>
        </div>
        <ResetPasswordForm />
      </div>
    </main>
  );
}
