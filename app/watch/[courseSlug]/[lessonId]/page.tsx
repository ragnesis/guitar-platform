import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import VideoPlayer from "@/components/VideoPlayer";
import { getCourse } from "@/lib/data";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonId: string }>;
}) {
  const { courseSlug, lessonId } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();

  const index = course.lessons.findIndex((l) => l.id === lessonId);
  if (index === -1) notFound();

  const lesson = course.lessons[index];
  const next = course.lessons[index + 1];

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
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
        </aside>
      </section>
    </main>
  );
}
