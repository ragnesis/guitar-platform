import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { courses } from "@/lib/data";

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-bold">All courses</h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="rounded-2xl border border-neutral-800 p-6 transition hover:border-amber-400">
              <span className="text-xs uppercase tracking-wide text-amber-400">
                {course.level}
              </span>
              <h2 className="mt-2 text-xl font-semibold">{course.title}</h2>
              <p className="mt-2 text-sm text-neutral-400">
                {course.description}
              </p>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span>{course.lessons.length} lessons</span>
                <span className="font-semibold">
                  ₹{course.price.toLocaleString("en-IN")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
