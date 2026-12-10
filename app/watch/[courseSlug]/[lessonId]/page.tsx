import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import VideoPlayer from "@/components/VideoPlayer";
import { getCourse } from "@/lib/data";

type Params = Promise<{ courseSlug: string; lessonId: string }>;

export default function WatchPage({ params }: { params: Params }) {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
      <Suspense
        fallback={
          <p className="px-6 py-8 text-neutral-500">Loading lesson…</p>
        }>
        <WatchContent params={params} />
      </Suspense>
    </main>
  );
}

async function WatchContent({ params }: { params: Params }) {
  const { courseSlug, lessonId } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();

  const index = course.lessons.findIndex((l) => l.id === lessonId);
  if (index === -1) notFound();

  const lesson = course.lessons[index];
  const next = course.lessons[index + 1];

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-[1fr_320px]">
      <div>
        <VideoPlayer title={lesson.title} viewerLabel="mayank@example.com" />
        <h1 className="mt-6 text-2xl font-bold">{lesson.title}</h1>
        <p className="mt-1 text-sm text-neutral-400">
          {course.title} · Lesson {index + 1} of {course.lessons.length}
        </p>
        {next && (
          <Link
            href={`/watch/${course.slug}/${next.id}`}
            className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-black hover:bg-amber-300">
            Next lesson →
          </Link>
        )}
      </div>

      <aside>
        <h2 className="font-semibold">Lessons</h2>
        <ul className="mt-3 divide-y divide-neutral-800 rounded-2xl border border-neutral-800">
          {course.lessons.map((l, i) => (
            <li key={l.id}>
              <Link
                href={`/watch/${course.slug}/${l.id}`}
                className={`flex justify-between px-4 py-3 text-sm hover:bg-neutral-900 ${
                  l.id === lessonId ? "text-amber-400" : ""
                }`}>
                <span>
                  {i + 1}. {l.title}
                </span>
                <span className="text-neutral-500">{l.duration}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
