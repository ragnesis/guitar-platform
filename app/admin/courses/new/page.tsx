"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const field = "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

export default function NewCoursePage() {
  const [saved, setSaved] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    if (!title) return;
    setSaved(title);
    e.currentTarget.reset();
  }

  return (
    <div className="max-w-xl">
      <Link href="/admin/courses" className="text-sm text-ink-soft underline-offset-4 hover:underline">
        All courses
      </Link>
      <h1 className="mt-4 font-display text-4xl">Add a course</h1>

      {saved && (
        <p role="status" className="mt-6 rounded-sm bg-honey/25 px-4 py-3 text-sm">
          “{saved}” added to this preview. It is not stored yet.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="title" className="text-sm font-medium">Course title</label>
          <input id="title" name="title" required className={field} />
        </div>
        <div>
          <label htmlFor="level" className="text-sm font-medium">Level</label>
          <select id="level" name="level" defaultValue="Beginner" className={field}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
        <div>
          <label htmlFor="price" className="text-sm font-medium">Price in rupees</label>
          <input id="price" name="price" type="number" min="0" inputMode="numeric" className={field} />
        </div>
        <div>
          <label htmlFor="description" className="text-sm font-medium">Short description</label>
          <textarea id="description" name="description" rows={4} className={field} />
        </div>
        <button className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">Save course</button>
      </form>
    </div>
  );
}
