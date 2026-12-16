import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import ForgotPasswordForm from "@/components/ForgotPasswordForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl">
            Reset your password
          </h1>
          <p className="mt-4 max-w-sm text-lg text-ink-soft">
            Enter the email you signed up with and we will send you a link to
            choose a new password.
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
