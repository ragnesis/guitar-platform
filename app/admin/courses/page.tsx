import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export default function AdminCourses() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-black uppercase">Courses</h1>
        <Link
          href="/admin/courses/new"
          className="press rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper hover:bg-wood">
          Add a course
        </Link>
      </div>
      <Suspense fallback={<p className="mt-8 text-ink-soft">Loading…</p>}>
        <CourseTable />
      </Suspense>
    </div>
  );
}

type Row = {
  id: string;
  title: string;
  level: string;
  price_inr: number;
  published: boolean;
  lessons: { count: number }[];
};

async function CourseTable() {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("courses")
    .select("id, title, level, price_inr, published, lessons(count)")
    .order("created_at");

  if (error) {
    console.error("admin courses failed:", error.message);
    return (
      <p role="alert" className="mt-8 text-red-800">
        Could not load the courses.
      </p>
    );
  }
  const rows = (data ?? []) as unknown as Row[];

  if (rows.length === 0) {
    return (
      <p className="mt-8 text-ink-soft">No courses yet. Add your first one.</p>
    );
  }

  return (
    <div className="mt-8 overflow-x-auto">
      <table className="w-full max-w-4xl text-left">
        <caption className="sr-only">All courses, including drafts</caption>
        <thead className="border-b border-ink/30 text-sm text-ink-soft">
          <tr>
            <th scope="col" className="py-3 pr-4 font-medium">
              Title
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Level
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Lessons
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Price
            </th>
            <th scope="col" className="py-3 font-medium">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/15">
          {rows.map((c) => (
            <tr key={c.id}>
              <th
                scope="row"
                className="py-4 pr-4 font-display text-xl font-bold">
                <Link
                  href={`/admin/courses/${c.id}`}
                  className="underline-offset-4 hover:underline">
                  {c.title}
                </Link>
              </th>
              <td className="py-4 pr-4">{c.level}</td>
              <td className="py-4 pr-4 font-mono">
                {c.lessons[0]?.count ?? 0}
              </td>
              <td className="py-4 pr-4 font-mono">
                ₹{c.price_inr.toLocaleString("en-IN")}
              </td>
              <td className="py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    c.published
                      ? "bg-emerald/15 text-emerald"
                      : "border border-ink/30 text-ink-soft"
                  }`}>
                  {c.published ? "Published" : "Draft"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
