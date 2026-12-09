import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
      <Link href="/" className="text-xl font-bold">
        {site.name}
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/courses" className="hover:text-amber-400">
          Courses
        </Link>
        <Link
          href="/login"
          className="rounded-full bg-amber-400 px-4 py-2 font-medium text-black hover:bg-amber-300">
          Log in
        </Link>
      </nav>
    </header>
  );
}
