"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // close after navigating, and when Escape is pressed
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const coursesHref = pathname === "/" ? "#courses" : "/courses";
  const link = "block rounded-md px-4 py-3 text-lg hover:bg-paper-deep";

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="press flex h-11 w-11 items-center justify-center rounded-full border border-ink/20">
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round">
          {open ? (
            <path d="m5 5 10 10M15 5 5 15" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" />
          )}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-ink/10 bg-paper/95 px-4 py-3 backdrop-blur-md">
          <Link
            href={coursesHref}
            className={link}
            onClick={() => setOpen(false)}>
            Courses
          </Link>
          <Link href="/chords" className={link} onClick={() => setOpen(false)}>
            Chords
          </Link>
          <Link
            href="/practice"
            className={link}
            onClick={() => setOpen(false)}>
            Practice
          </Link>
        </nav>
      )}
    </div>
  );
}

