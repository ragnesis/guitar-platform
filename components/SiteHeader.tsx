import { Suspense } from "react";
import Link from "next/link";
import HeaderAuth from "@/components/HeaderAuth";
import MobileMenu from "@/components/MobileMenu";
import NavCoursesLink from "@/components/NavCoursesLink";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/75 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3">
        <Link
          href="/"
          className="font-display text-3xl font-black uppercase tracking-wide">
          {site.name}
          <span className="text-honey">.</span>
        </Link>

        <div className="flex items-center gap-3 text-sm sm:gap-6">
          <nav aria-label="Main" className="hidden items-center gap-6 sm:flex">
            <Suspense
              fallback={
                <Link
                  href="/courses"
                  className="underline-offset-4 hover:underline">
                  Courses
                </Link>
              }>
              <NavCoursesLink />
            </Suspense>
            <Link href="/chords" className="underline-offset-4 hover:underline">
              Chords
            </Link>
            <Link
              href="/practice"
              className="underline-offset-4 hover:underline">
              Practice
            </Link>
          </nav>

          {/* reads the session on the server; the empty box holds the space while it loads */}
          <Suspense
            fallback={<span aria-hidden className="inline-block h-9 w-24" />}>
            <HeaderAuth />
          </Suspense>

          <Suspense
            fallback={
              <span aria-hidden className="inline-block h-11 w-11 sm:hidden" />
            }>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
