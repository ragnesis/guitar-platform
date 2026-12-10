import { courses, notices } from "@/lib/data";

export default function AdminOverview() {
  const lessonCount = courses.reduce((sum, c) => sum + c.lessons.length, 0);

  const stats = [
    { label: "Courses", value: courses.length },
    { label: "Lessons", value: lessonCount },
    { label: "Notices", value: notices.length },
    { label: "Learners (fake)", value: 128 },
    { label: "Revenue this month (fake)", value: "₹24,500" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-neutral-800 p-6">
            <p className="text-sm text-neutral-400">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
