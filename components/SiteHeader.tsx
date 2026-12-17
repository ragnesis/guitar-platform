import { Suspense } from "react";
import Link from "next/link";
import HeaderAuth from "@/components/HeaderAuth";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="relative border-b border-current/15">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-3xl font-black uppercase tracking-wide">
          {site.name}
          <span className="text-honey">.</span>
        </Link>
        <nav
          aria-label="Main"
          className="flex items-center gap-5 text-sm sm:gap-6">
          <Link href="/courses" className="underline-offset-4 hover:underline">
            Courses
          </Link>
          {/* reads the session on the server; the empty box holds the space while it loads */}
          <Suspense
            fallback={<span aria-hidden className="inline-block h-9 w-28" />}>
            <HeaderAuth />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
