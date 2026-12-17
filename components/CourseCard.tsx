import Link from "next/link";
import type { Course } from "@/lib/data";
import { site } from "@/lib/site";
import { totalMinutes } from "@/lib/format";

export default function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group grid items-center gap-x-8 gap-y-3 py-8 sm:grid-cols-[5rem_1fr_auto]"
    >
      <span
        aria-hidden
        className="font-display text-6xl font-black text-ink/15 transition-colors group-hover:text-honey sm:text-7xl"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <span className="rounded-full border border-wood/50 px-3 py-1 text-sm text-wood">{course.level}</span>
        <h3 className="mt-3 font-display text-3xl font-black uppercase tracking-wide sm:text-4xl">
          <span className="sweep">{course.title}</span>
        </h3>
        <p className="mt-2 max-w-xl text-ink-soft">{course.description}</p>
        <p className="mt-3 font-mono text-sm text-ink-soft">
          {course.lessons.length} lessons, {totalMinutes(course)} min, with {site.instructor.name}
        </p>
      </div>
      <p className="font-display text-4xl font-black text-honey">₹{course.price.toLocaleString("en-IN")}</p>
    </Link>
  );
}