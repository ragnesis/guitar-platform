import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import { getCourse } from "@/lib/db";
import { totalMinutes } from "@/lib/format";
import { site } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export default function CoursePage({ params }: { params: Params }) {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <Suspense
        fallback={<p className="px-6 py-14 text-ink-soft">Loading course…</p>}>
        <CourseContent params={params} />
      </Suspense>
    </main>
  );
}

async function CourseContent({ params }: { params: Params }) {
  await connection();
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) notFound();

  return (
    <section className="mx-auto max-w-3xl px-6 py-14">
      <Link
        href="/courses"
        className="text-sm text-ink-soft underline-offset-4 hover:underline">
        All courses
      </Link>
      <p className="mt-8">
        <span className="rounded-full border border-wood/40 px-3 py-1 text-sm text-wood">
          {course.level}
        </span>
      </p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">{course.title}</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        {course.description}
      </p>
      <p className="mt-3 text-sm text-ink-soft">
        With {site.instructor.name}. {course.lessons.length} lessons,{" "}
        {totalMinutes(course)} min.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <p className="font-display text-3xl">
          ₹{course.price.toLocaleString("en-IN")}
        </p>
        <button
          type="button"
          className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">
          Buy course
        </button>
        <p className="text-sm text-ink-soft">Payments are not live yet.</p>
      </div>

      <h2 className="mt-14 font-display text-2xl">Lessons</h2>
      <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
        {course.lessons.map((lesson, i) => (
          <li key={lesson.id}>
            <Link
              href={`/watch/${course.slug}/${lesson.id}`}
              className="flex items-center gap-4 py-4 hover:bg-paper-deep">
              <span className="w-6 text-center font-display text-ink-soft">
                {i + 1}
              </span>
              <span className="flex-1">{lesson.title}</span>
              {lesson.isFreePreview && (
                <span className="rounded-full bg-honey/25 px-2 py-0.5 text-xs text-honey-ink">
                  Free preview
                </span>
              )}
              <span className="text-sm text-ink-soft">{lesson.duration}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
