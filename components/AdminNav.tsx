"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/notices", label: "Notices" },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="mt-8 flex gap-2 md:flex-col md:gap-1">
      {links.map((l) => {
        const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-sm px-3 py-2 text-sm hover:bg-paper ${active ? "bg-paper font-semibold" : ""}`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
