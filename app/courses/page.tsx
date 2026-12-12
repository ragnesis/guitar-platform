import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/lib/data";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="font-display text-4xl sm:text-5xl">Courses</h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          Pick the level that fits where you are now. Every course starts with a free preview lesson.
        </p>
        <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
          {courses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>
    </main>
  );
}
