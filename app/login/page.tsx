import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";

type SearchParams = Promise<{ next?: string }>;

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <Suspense>
        <LoginForm searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function LoginForm({ searchParams }: { searchParams: SearchParams }) {
  const { next } = await searchParams;
  return <AuthForm mode="login" next={next} />;
}
