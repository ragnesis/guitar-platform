import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
      <AuthForm mode="login" />
    </main>
  );
}
