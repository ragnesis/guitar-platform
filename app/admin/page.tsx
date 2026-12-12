import Link from "next/link";
import { courses, notices } from "@/lib/data";

export default function AdminOverview() {
  const lessonCount = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const stats = [
    { label: "Courses", value: courses.length },
    { label: "Lessons", value: lessonCount },
    { label: "Notices", value: notices.length },
    { label: "Learners (sample)", value: 128 },
    { label: "Revenue this month (sample)", value: "₹24,500" },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl">Overview</h1>

      <dl className="mt-8 grid max-w-3xl divide-y divide-ink/15 border-y border-ink/15">
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between py-4">
            <dt className="text-ink-soft">{s.label}</dt>
            <dd className="font-display text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/admin/courses/new" className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">
          Add a course
        </Link>
        <Link href="/admin/notices" className="rounded-full border border-ink/30 px-6 py-3 font-medium hover:border-ink">
          Post a notice
        </Link>
      </div>
    </div>
  );
}
