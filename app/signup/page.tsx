import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";
import { logout } from "@/app/auth/actions";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
      <AuthForm mode="signup" />
    </main>
  );
}
