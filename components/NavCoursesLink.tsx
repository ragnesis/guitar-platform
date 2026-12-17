"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavCoursesLink() {
  const pathname = usePathname();
  return (
    <Link
      href={pathname === "/" ? "#courses" : "/courses"}
      className="underline-offset-4 hover:underline">
      Courses
    </Link>
  );
}
