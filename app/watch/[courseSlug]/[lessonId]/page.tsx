import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import VideoPlayer from "@/components/VideoPlayer";
import KeepAwake from "@/components/KeepAwake";
import { getCourse } from "@/lib/db";

type Params = Promise<{ courseSlug: string; lessonId: string }>;

export default function WatchPage({ params }: { params: Params }) {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <Suspense
        fallback={<p className="px-6 py-10 text-ink-soft">Loading lesson…</p>}>
        <WatchContent params={params} />
      </Suspense>
    </main>
  );
}

async function WatchContent({ params }: { params: Params }) {
  await connection();
  const { courseSlug, lessonId } = await params;
  const course = await getCourse(courseSlug);
  if (!course) notFound();

  const index = course.lessons.findIndex((l) => l.id === lessonId);
  if (index === -1) notFound();

  const lesson = course.lessons[index];
  const next = course.lessons[index + 1];

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[1fr_20rem]">
      <div>
        <VideoPlayer title={lesson.title} viewerLabel="your.name@example.com" />
        <KeepAwake />
        <h1 className="mt-6 font-display text-3xl">{lesson.title}</h1>
        <p className="mt-1 text-sm text-ink-soft">
          <Link
            href={`/courses/${course.slug}`}
            className="underline underline-offset-4">
            {course.title}
          </Link>
          , lesson {index + 1} of {course.lessons.length}
        </p>
        {next && (
          <Link
            href={`/watch/${course.slug}/${next.id}`}
            className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">
            Next lesson
          </Link>
        )}
      </div>

      <aside
        aria-label="Lessons in this course"
        className="self-start rounded-lg bg-paper-deep p-4">
        <h2 className="font-display text-xl">Lessons</h2>
        <ul className="mt-3 divide-y divide-ink/15">
          {course.lessons.map((l, i) => (
            <li key={l.id}>
              <Link
                href={`/watch/${course.slug}/${l.id}`}
                aria-current={l.id === lessonId ? "page" : undefined}
                className={`flex justify-between gap-3 py-3 text-sm hover:underline ${
                  l.id === lessonId ? "font-semibold text-honey-ink" : ""
                }`}>
                <span>
                  {i + 1}. {l.title}
                </span>
                <span className="text-ink-soft">{l.duration}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
