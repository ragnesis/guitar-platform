import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import CourseCatalog from "@/components/CourseCatalog";
import { getCourses } from "@/lib/db";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="hero-glow border-b border-ink/15">
        <div className="mx-auto max-w-4xl px-6 py-14 sm:py-16">
          <h1 className="font-display text-6xl font-black uppercase leading-[0.88] sm:text-8xl">
            Courses
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink-soft">
            Pick the level that fits where you are now. Every course starts with
            a free preview lesson.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 py-10">
        <Suspense fallback={<p className="text-ink-soft">Loading courses…</p>}>
          <Catalogue />
        </Suspense>
      </section>
    </main>
  );
}

async function Catalogue() {
  await connection();
  const courses = await getCourses();

  if (courses.length === 0) {
    return <p className="text-ink-soft">New courses are coming soon.</p>;
  }
  return <CourseCatalog courses={courses} />;
}
