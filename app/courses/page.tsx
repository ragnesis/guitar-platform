import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import CourseCard from "@/components/CourseCard";
import { getCourses } from "@/lib/db";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="font-display text-4xl sm:text-5xl">Courses</h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          Pick the level that fits where you are now. Every course starts with a
          free preview lesson.
        </p>
        <Suspense
          fallback={<p className="mt-10 text-ink-soft">Loading courses…</p>}>
          <CourseList />
        </Suspense>
      </section>
    </main>
  );
}

async function CourseList() {
  await connection();
  const courses = await getCourses();

  if (courses.length === 0) {
    return <p className="mt-10 text-ink-soft">New courses are coming soon.</p>;
  }
  return (
    <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}
