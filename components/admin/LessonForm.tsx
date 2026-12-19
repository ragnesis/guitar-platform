"use client";

import { useActionState, useEffect, useRef } from "react";
import { addLesson, updateLesson, type AdminState } from "@/app/admin/actions";
import { formatDuration } from "@/lib/format";

type LessonValues = {
  id: string;
  title: string;
  duration_seconds: number;
  is_free_preview: boolean;
};

const field =
  "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

export default function LessonForm({
  courseId,
  lesson,
}: {
  courseId?: string;
  lesson?: LessonValues;
}) {
  const editing = Boolean(lesson);
  const [state, action, pending] = useActionState<AdminState, FormData>(
    editing ? updateLesson : addLesson,
    undefined,
  );
  const ref = useRef<HTMLFormElement>(null);
  const key = lesson?.id ?? "new";

  // clear the form after a lesson is added
  useEffect(() => {
    if (!editing && state?.message) ref.current?.reset();
  }, [state, editing]);

  return (
    <form ref={ref} action={action} className="mt-4 space-y-4">
      {lesson ? (
        <input type="hidden" name="id" value={lesson.id} />
      ) : (
        <input type="hidden" name="courseId" value={courseId ?? ""} />
      )}

      <div>
        <label htmlFor={`title-${key}`} className="text-sm font-medium">
          Lesson title
        </label>
        <input
          id={`title-${key}`}
          name="title"
          defaultValue={lesson?.title}
          maxLength={120}
          className={field}
        />
      </div>

      <div>
        <label htmlFor={`duration-${key}`} className="text-sm font-medium">
          Length (minutes:seconds)
        </label>
        <input
          id={`duration-${key}`}
          name="duration"
          defaultValue={lesson ? formatDuration(lesson.duration_seconds) : ""}
          placeholder="8:30"
          inputMode="numeric"
          className={`${field} font-mono`}
        />
      </div>

      <label className="flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          name="free"
          defaultChecked={lesson?.is_free_preview ?? false}
          className="h-5 w-5 accent-honey"
        />
        <span>
          Free preview
          <span className="block text-sm text-ink-soft">
            Anyone can watch this lesson before buying.
          </span>
        </span>
      </label>

      {state?.error && (
        <p role="alert" className="text-sm text-red-800">
          {state.error}
        </p>
      )}
      {state?.message && (
        <p role="status" className="text-sm text-green-900">
          {state.message}
        </p>
      )}

      <button
        disabled={pending}
        className="press min-h-11 rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood disabled:opacity-60">
        {pending ? "Saving…" : editing ? "Save lesson" : "Add lesson"}
      </button>
    </form>
  );
}
