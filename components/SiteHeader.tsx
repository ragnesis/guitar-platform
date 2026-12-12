import Link from "next/link";
import { site } from "@/lib/site";

// No background of its own: it inherits the colours of the page it sits on.
export default function SiteHeader() {
  return (
    <header className="relative border-b border-current/15">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl">{site.name}</Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-sm sm:gap-6">
          <Link href="/courses" className="underline-offset-4 hover:underline">Courses</Link>
          <Link href="/login" className="underline-offset-4 hover:underline">Log in</Link>
          <Link href="/signup" className="rounded-full bg-honey px-4 py-2 font-medium text-ink hover:brightness-95">
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  );
}
