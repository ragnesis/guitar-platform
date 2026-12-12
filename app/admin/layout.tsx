import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import { site } from "@/lib/site";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <aside className="bg-paper-deep p-5 md:w-60 md:shrink-0">
        <Link href="/" className="font-display text-2xl">{site.name}</Link>
        <p className="text-sm text-ink-soft">Tutor admin</p>
        <AdminNav />
      </aside>
      <main id="main" className="flex-1 p-6 md:p-10">
        <p className="mb-8 max-w-xl rounded-sm border border-wood/40 px-4 py-3 text-sm text-ink-soft">
          Preview only: changes made here are not saved yet. Saving arrives with the database.
        </p>
        {children}
      </main>
    </div>
  );
}
