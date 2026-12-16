import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import ChordChart from "@/components/ChordChart";
import CourseCard from "@/components/CourseCard";
import { getCourses } from "@/lib/db";
import { site } from "@/lib/site";

const steps = [
  {
    title: "Watch",
    text: "Short video lessons, one skill at a time, with a free preview before you buy.",
  },
  {
    title: "Practise",
    text: "Chord charts, tabs and notes sit beside the video so you can play along.",
  },
  {
    title: "Keep going",
    text: "Your dashboard shows finished lessons and what to play next.",
  },
];

const tab = `e|--0--0--0--|
B|--1--1--1--|
G|--0--0--0--|
D|--2--2--2--|
A|--3--3--3--|
E|-----------|`;

export default function Home() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <HomeContent />
      </Suspense>
    </main>
  );
}

async function HomeContent() {
  await connection();
  const courses = await getCourses();
  const first = courses[0];
  const preview = first?.lessons[1] ?? first?.lessons[0];
  const done = first ? Math.min(2, first.lessons.length) : 0;

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-20">
        <div>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            {site.description} Start with a free lesson, then pick a course when
            you are ready.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">
              Browse courses
            </Link>
            {first && first.lessons[0] && (
              <Link
                href={`/watch/${first.slug}/${first.lessons[0].id}`}
                className="rounded-full border border-ink/30 px-6 py-3 font-medium hover:border-ink">
                Watch a free lesson
              </Link>
            )}
          </div>
        </div>

        {first && preview && (
          <aside
            aria-label="Lesson preview"
            className="rounded-lg bg-paper-deep p-4 sm:p-5">
            <div className="relative aspect-video overflow-hidden rounded-sm bg-ink text-paper">
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-honey text-ink">
                ▶
              </span>
              <p className="absolute bottom-3 left-4 font-display text-lg">
                {preview.title}
              </p>
              <span className="absolute bottom-3 right-4 text-sm">
                {preview.duration}
              </span>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start">
              <ChordChart name="C major" frets={["x", 3, 2, 0, 1, 0]} />
              <div>
                <pre
                  aria-label="C major chord tab"
                  className="overflow-x-auto rounded-sm bg-paper p-3 font-mono text-xs leading-5">
                  {tab}
                </pre>
                <p className="mt-4 text-sm">
                  Lesson {done} of {first.lessons.length}, {first.title}
                </p>
                <div className="mt-2 h-2 rounded-full bg-paper">
                  <div
                    className="h-2 rounded-full bg-wood"
                    style={{ width: `${(done / first.lessons.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </aside>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex items-end justify-between border-b border-ink/15 pb-4">
          <h2 className="font-display text-3xl">Courses</h2>
          <Link
            href="/courses"
            className="text-honey-ink underline underline-offset-4">
            See all courses
          </Link>
        </div>
        {courses.length === 0 ? (
          <p className="py-8 text-ink-soft">New courses are coming soon.</p>
        ) : (
          <div className="divide-y divide-ink/15">
            {courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-paper-deep">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-3xl">How a lesson works</h2>
          <ol className="space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="font-display text-4xl text-wood">{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl">{s.title}</h3>
                  <p className="mt-1 max-w-md text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
