import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <AuthForm mode="signup" />
    </main>
  );
}
