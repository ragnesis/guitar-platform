import Link from "next/link";
import { site } from "@/lib/site";

// No background of its own: it inherits the colours of the page it sits on,
// so it works on both the new light pages and the old dark ones until they are restyled.
export default function SiteHeader() {
  return (
    <header className="border-b border-current/15">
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
