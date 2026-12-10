import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/notices", label: "Notices" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 md:flex">
      <aside className="border-b border-neutral-800 p-5 md:w-56 md:border-b-0 md:border-r">
        <Link href="/" className="text-lg font-bold">
          {site.name}
        </Link>
        <p className="text-xs text-amber-400">Admin</p>
        <nav className="mt-6 flex gap-4 text-sm md:flex-col md:gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-amber-400">
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1 p-6 md:p-10">{children}</div>
    </div>
  );
}
