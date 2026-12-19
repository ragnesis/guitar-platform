import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import CourseForm from "@/components/admin/CourseForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import LessonForm from "@/components/admin/LessonForm";
import { deleteCourse, deleteLesson, moveLesson } from "@/app/admin/actions";
import { formatDuration } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

type Params = Promise<{ id: string }>;

function Arrow({ up }: { up: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">
      {up ? (
        <path d="M10 16V4m-5 5 5-5 5 5" />
      ) : (
        <path d="M10 4v12m-5-5 5 5 5-5" />
      )}
    </svg>
  );
}

export default function EditCoursePage({ params }: { params: Params }) {
  return (
    <div>
      <Link
        href="/admin/courses"
        className="text-sm text-ink-soft underline-offset-4 hover:underline">
        All courses
      </Link>
      <Suspense fallback={<p className="mt-6 text-ink-soft">Loading…</p>}>
        <EditContent params={params} />
      </Suspense>
    </div>
  );
}

async function EditContent({ params }: { params: Params }) {
  await connection();
  const { id } = await params;
  const supabase = await createClient();

  const { data: course } = await supabase
    .from("courses")
    .select("id, title, slug, level, price_inr, description, published")
    .eq("id", id)
    .maybeSingle();
  if (!course) notFound();

  const { data: lessons } = await supabase
    .from("lessons")
    .select("id, title, duration_seconds, position, is_free_preview")
    .eq("course_id", id)
    .order("position")
    .order("created_at");

  const list = lessons ?? [];
  const arrowButton =
    "press flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 hover:border-honey hover:text-honey disabled:opacity-30 disabled:hover:border-ink/30 disabled:hover:text-inherit";

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-black uppercase">
          {course.title}
        </h1>
        {course.published && (
          <Link
            href={`/courses/${course.slug}`}
            className="text-sm text-honey-ink underline underline-offset-4">
            View on the site
          </Link>
        )}
      </div>

      <CourseForm course={course} />

      <section
        aria-labelledby="lessons-title"
        className="mt-14 max-w-xl border-t border-ink/15 pt-8">
        <h2
          id="lessons-title"
          className="font-display text-3xl font-black uppercase">
          Lessons
        </h2>

        {list.length === 0 ? (
          <p className="mt-4 text-ink-soft">
            No lessons yet. Add the first one below.
          </p>
        ) : (
          <ol className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
            {list.map((l, i) => (
              <li key={l.id} className="py-4">
                <div className="flex items-start gap-3">
                  <span className="w-6 shrink-0 pt-1 text-center font-display text-xl text-ink-soft">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{l.title}</p>
                    <p className="font-mono text-sm text-ink-soft">
                      {formatDuration(l.duration_seconds)}
                      {l.is_free_preview ? ", free preview" : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <form action={moveLesson}>
                      <input type="hidden" name="id" value={l.id} />
                      <input type="hidden" name="dir" value="up" />
                      <button
                        disabled={i === 0}
                        aria-label={`Move ${l.title} up`}
                        className={arrowButton}>
                        <Arrow up />
                      </button>
                    </form>
                    <form action={moveLesson}>
                      <input type="hidden" name="id" value={l.id} />
                      <input type="hidden" name="dir" value="down" />
                      <button
                        disabled={i === list.length - 1}
                        aria-label={`Move ${l.title} down`}
                        className={arrowButton}>
                        <Arrow up={false} />
                      </button>
                    </form>
                  </div>
                </div>

                <details className="mt-3 pl-9">
                  <summary className="min-h-11 cursor-pointer py-2 text-sm underline underline-offset-4">
                    Edit this lesson
                  </summary>
                  <LessonForm lesson={l} />
                </details>
                <div className="pl-9">
                  <ConfirmDelete
                    action={deleteLesson}
                    id={l.id}
                    label="Delete this lesson"
                    question="Delete this lesson?"
                  />
                </div>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-10">
          <h3 className="font-display text-2xl font-bold uppercase">
            Add a lesson
          </h3>
          <LessonForm courseId={course.id} />
        </div>
      </section>

      <section
        aria-labelledby="danger-title"
        className="mt-14 max-w-xl border-t border-ink/15 pt-8">
        <h2
          id="danger-title"
          className="font-display text-3xl font-black uppercase">
          Delete course
        </h2>
        <p className="mt-2 text-ink-soft">
          This removes the course and all its lessons. It cannot be undone.
        </p>
        <div className="mt-3">
          <ConfirmDelete
            action={deleteCourse}
            id={course.id}
            label="Delete this course"
            question="Delete this course and its lessons?"
          />
        </div>
      </section>
    </>
  );
}
