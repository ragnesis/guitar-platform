"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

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

  const input =
    "w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 outline-none focus:border-amber-400";

  return (
    <div className="max-w-xl">
      <Link
        href="/admin/courses"
        className="text-sm text-neutral-400 hover:text-amber-400">
        ← Courses
      </Link>
      <h1 className="mt-4 text-3xl font-bold">New course</h1>

      {saved && (
        <p className="mt-6 rounded-lg bg-green-400/10 p-4 text-sm text-green-400">
          "{saved}" saved (fake: nothing is stored yet).
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input
          name="title"
          placeholder="Course title"
          required
          className={input}
        />
        <select name="level" className={input} defaultValue="Beginner">
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <input
          name="price"
          type="number"
          min="0"
          placeholder="Price in ₹"
          className={input}
        />
        <textarea
          name="description"
          rows={4}
          placeholder="Description"
          className={input}
        />
        <button className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black hover:bg-amber-300">
          Save course
        </button>
      </form>
    </div>
  );
}
