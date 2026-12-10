import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import { courses, getCourse } from "@/lib/data";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default function CoursePage({ params }: { params: Params }) {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
      <Suspense
        fallback={
          <p className="px-6 py-12 text-neutral-500">Loading course…</p>
        }>
        <CourseContent params={params} />
      </Suspense>
    </main>
  );
}

async function CourseContent({ params }: { params: Params }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/courses"
        className="text-sm text-neutral-400 hover:text-amber-400">
        ← All courses
      </Link>
      <span className="mt-6 block text-xs uppercase tracking-wide text-amber-400">
        {course.level}
      </span>
      <h1 className="mt-2 text-4xl font-bold">{course.title}</h1>
      <p className="mt-4 text-neutral-400">{course.description}</p>

      <div className="mt-8 flex items-center gap-6">
        <span className="text-2xl font-semibold">
          ₹{course.price.toLocaleString("en-IN")}
        </span>
        <button className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black hover:bg-amber-300">
          Buy course
        </button>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Lessons</h2>
      <ul className="mt-4 divide-y divide-neutral-800 rounded-2xl border border-neutral-800">
        {course.lessons.map((lesson, i) => (
          <li key={lesson.id}>
            <Link
              href={`/watch/${course.slug}/${lesson.id}`}
              className="flex items-center justify-between px-5 py-4 hover:bg-neutral-900">
              <span>
                <span className="mr-3 text-neutral-500">{i + 1}</span>
                {lesson.title}
              </span>
              <span className="flex items-center gap-3 text-sm text-neutral-400">
                {lesson.isFreePreview && (
                  <span className="rounded-full bg-amber-400/10 px-2 py-1 text-xs text-amber-400">
                    Free preview
                  </span>
                )}
                {lesson.duration}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
