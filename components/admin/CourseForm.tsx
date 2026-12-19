"use client";

import { useActionState } from "react";
import {
  createCourse,
  updateCourse,
  type AdminState,
} from "@/app/admin/actions";

type CourseValues = {
  id: string;
  title: string;
  slug: string;
  level: string;
  price_inr: number;
  description: string | null;
  published: boolean;
};

const field =
  "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

export default function CourseForm({ course }: { course?: CourseValues }) {
  const editing = Boolean(course);
  const [state, action, pending] = useActionState<AdminState, FormData>(
    editing ? updateCourse : createCourse,
    undefined,
  );

  return (
    <form action={action} className="mt-8 max-w-xl space-y-5">
      {course && <input type="hidden" name="id" value={course.id} />}

      <div>
        <label htmlFor="title" className="text-sm font-medium">
          Course title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={course?.title}
          maxLength={100}
          className={field}
        />
      </div>

      <div>
        <label htmlFor="slug" className="text-sm font-medium">
          Web address
        </label>
        <input
          id="slug"
          name="slug"
          defaultValue={course?.slug}
          aria-describedby="slug-hint"
          className={`${field} font-mono`}
        />
        <p id="slug-hint" className="mt-1 text-sm text-ink-soft">
          Appears as /courses/your-address. Leave it empty to make one from the
          title. Changing it later breaks old links.
        </p>
      </div>

      <div>
        <label htmlFor="level" className="text-sm font-medium">
          Level
        </label>
        <select
          id="level"
          name="level"
          defaultValue={course?.level ?? "Beginner"}
          className={field}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div>
        <label htmlFor="price" className="text-sm font-medium">
          Price in rupees
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="0"
          step="1"
          inputMode="numeric"
          defaultValue={course?.price_inr}
          className={field}
        />
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium">
          Short description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          maxLength={2000}
          defaultValue={course?.description ?? ""}
          className={field}
        />
      </div>

      <label className="flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          name="published"
          defaultChecked={course?.published ?? false}
          className="h-5 w-5 accent-honey"
        />
        <span>
          Published
          <span className="block text-sm text-ink-soft">
            Unticked courses are drafts that learners cannot see.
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
        {pending ? "Saving…" : editing ? "Save changes" : "Create course"}
      </button>
    </form>
  );
}
