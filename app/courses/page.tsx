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
      <section className="hero-bg border-b border-ink/15">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <h1 className="rise font-display text-7xl font-black uppercase leading-[0.86] sm:text-9xl">
            Courses
          </h1>
          <p
            className="rise mt-6 max-w-md text-lg text-ink-soft"
            style={{ animationDelay: "140ms" }}>
            Pick the level that fits where you are now. Every course starts with
            a free preview lesson.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 py-10">
        <Suspense fallback={<p className="text-ink-soft">Loading courses…</p>}>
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
    return <p className="text-ink-soft">New courses are coming soon.</p>;
  }
  return (
    <div className="divide-y divide-ink/15">
      {courses.map((c, i) => (
        <CourseCard key={c.id} course={c} index={i} />
      ))}
    </div>
  );
}
