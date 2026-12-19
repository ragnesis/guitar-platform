import { Suspense } from "react";
import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import { site } from "@/lib/site";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <aside className="bg-paper-deep p-5 md:w-60 md:shrink-0">
        <Link href="/" className="font-display text-2xl font-black uppercase">
          {site.name}
        </Link>
        <p className="text-sm text-ink-soft">Tutor admin</p>
        <Suspense fallback={<div aria-hidden className="mt-8 h-10" />}>
          <AdminNav />
        </Suspense>
      </aside>
      <main id="main" className="min-w-0 flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}
