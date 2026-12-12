import Link from "next/link";
import type { Course } from "@/lib/data";
import { site } from "@/lib/site";

function totalMinutes(course: Course) {
  const seconds = course.lessons.reduce((sum, lesson) => {
    const [m, s] = lesson.duration.split(":").map(Number);
    return sum + m * 60 + s;
  }, 0);
  return Math.round(seconds / 60);
}

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group grid gap-4 py-8 sm:grid-cols-[1fr_auto] sm:items-center"
    >
      <div>
        <span className="rounded-full border border-wood/40 px-3 py-1 text-sm text-wood">{course.level}</span>
        <h3 className="mt-3 font-display text-2xl decoration-honey underline-offset-4 group-hover:underline">
          {course.title}
        </h3>
        <p className="mt-2 max-w-xl text-ink-soft">{course.description}</p>
        <p className="mt-3 text-sm text-ink-soft">
          {course.lessons.length} lessons, {totalMinutes(course)} min, with {site.instructor.name}
        </p>
      </div>
      <p className="font-display text-2xl">₹{course.price.toLocaleString("en-IN")}</p>
    </Link>
  );
}
