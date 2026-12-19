import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export default function AdminOverview() {
  return (
    <div>
      <h1 className="font-display text-4xl font-black uppercase">Overview</h1>
      <Suspense fallback={<p className="mt-8 text-ink-soft">Loading…</p>}>
        <Stats />
      </Suspense>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/admin/courses/new"
          className="press rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">
          Add a course
        </Link>
        <Link
          href="/admin/notices"
          className="press rounded-full border border-ink/30 px-6 py-3 font-medium hover:border-honey hover:text-honey">
          Post a notice
        </Link>
      </div>
    </div>
  );
}

async function Stats() {
  await connection();
  const supabase = await createClient();
  const [courses, lessons, notices] = await Promise.all([
    supabase.from("courses").select("id, published"),
    supabase.from("lessons").select("id", { count: "exact", head: true }),
    supabase.from("notices").select("id", { count: "exact", head: true }),
  ]);

  const all = courses.data ?? [];
  const stats = [
    {
      label: "Published courses",
      value: all.filter((c) => c.published).length,
    },
    { label: "Draft courses", value: all.filter((c) => !c.published).length },
    { label: "Lessons", value: lessons.count ?? 0 },
    { label: "Notices", value: notices.count ?? 0 },
  ];

  return (
    <dl className="mt-8 grid max-w-3xl divide-y divide-ink/15 border-y border-ink/15">
      {stats.map((s) => (
        <div key={s.label} className="flex items-baseline justify-between py-4">
          <dt className="text-ink-soft">{s.label}</dt>
          <dd className="font-display text-4xl font-black text-honey">
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
