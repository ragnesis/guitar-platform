import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import CourseForm from "@/components/admin/CourseForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { deleteCourse } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";

type Params = Promise<{ id: string }>;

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
    .select("id, title, duration_seconds, position")
    .eq("course_id", id)
    .order("position");

  return (
    <>
      <h1 className="mt-4 font-display text-4xl font-black uppercase">
        {course.title}
      </h1>
      <CourseForm course={course} />

      <section
        aria-labelledby="lessons-title"
        className="mt-14 max-w-xl border-t border-ink/15 pt-8">
        <h2
          id="lessons-title"
          className="font-display text-3xl font-black uppercase">
          Lessons
        </h2>
        {lessons && lessons.length > 0 ? (
          <ol className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
            {lessons.map((l) => (
              <li
                key={l.id}
                className="flex items-center justify-between gap-4 py-3">
                <span>{l.title}</span>
                <span className="font-mono text-sm text-ink-soft">
                  {Math.floor(l.duration_seconds / 60)}:
                  {String(l.duration_seconds % 60).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-ink-soft">No lessons yet.</p>
        )}
        <p className="mt-4 text-sm text-ink-soft">
          Adding, editing and reordering lessons comes in the next session.
        </p>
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
