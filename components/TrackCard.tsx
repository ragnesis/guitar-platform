import Link from "next/link";
import type { Course } from "@/lib/data";
import { totalMinutes } from "@/lib/format";

const tone = {
  Beginner: { text: "text-emerald", border: "hover:border-emerald/60" },
  Intermediate: { text: "text-honey", border: "hover:border-honey/60" },
  Advanced: { text: "text-ember", border: "hover:border-ember/60" },
} as const;

export default function TrackCard({
  course,
  featured = false,
}: {
  course: Course;
  featured?: boolean;
}) {
  const t = tone[course.level];
  return (
    <Link
      href={`/courses/${course.slug}`}
      className={`group press flex flex-col justify-between rounded-lg border border-ink/15 bg-paper-deep p-6 transition-colors duration-200 sm:p-8 ${t.border} ${
        featured ? "lg:row-span-2 lg:p-10" : ""
      }`}>
      <div>
        <p
          className={`font-display text-xl font-bold uppercase tracking-wide ${t.text}`}>
          {course.level}
        </p>
        <h3
          className={`mt-3 font-display font-black uppercase leading-[0.9] ${
            featured ? "text-5xl sm:text-7xl" : "text-4xl"
          }`}>
          <span className="sweep">{course.title}</span>
        </h3>
        <p
          className={`mt-4 max-w-md text-ink-soft ${featured ? "text-lg" : ""}`}>
          {course.description}
        </p>
      </div>
      <div className="mt-8 flex items-end justify-between gap-4">
        <p className="font-mono text-sm text-ink-soft">
          {course.lessons.length} lessons, {totalMinutes(course)} min
        </p>
        <p className="font-display text-3xl font-black text-honey">
          ₹{course.price.toLocaleString("en-IN")}
        </p>
      </div>
    </Link>
  );
}
