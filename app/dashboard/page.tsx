import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { logout } from "@/app/auth/actions";
import { enrollments, getCourse, notices } from "@/lib/data";

const badge = {
  sale: "bg-green-400/10 text-green-400",
  announcement: "bg-amber-400/10 text-amber-400",
  notice: "bg-sky-400/10 text-sky-400",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">My dashboard</h1>
          <form action={logout}>
            <button className="rounded-full border border-neutral-700 px-4 py-2 text-sm hover:border-amber-400">
              Log out
            </button>
          </form>
        </div>

        <h2 className="mt-10 text-xl font-semibold">My courses</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {enrollments.map((e) => {
            const course = getCourse(e.courseSlug);
            if (!course) return null;
            const percent = Math.round(
              (e.completedLessons / course.lessons.length) * 100,
            );
            return (
              <Link
                key={e.courseSlug}
                href={`/courses/${course.slug}`}
                className="rounded-2xl border border-neutral-800 p-6 hover:border-amber-400">
                <h3 className="font-semibold">{course.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">
                  {e.completedLessons} of {course.lessons.length} lessons done
                </p>
                <div className="mt-4 h-2 rounded-full bg-neutral-800">
                  <div
                    className="h-2 rounded-full bg-amber-400"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <h2 className="mt-12 text-xl font-semibold">Notices</h2>
        <ul className="mt-4 space-y-4">
          {notices.map((n) => (
            <li
              key={n.id}
              className="rounded-2xl border border-neutral-800 p-5">
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-2 py-1 text-xs capitalize ${badge[n.type]}`}>
                  {n.type}
                </span>
                <span className="text-xs text-neutral-500">{n.date}</span>
              </div>
              <h3 className="mt-3 font-semibold">{n.title}</h3>
              <p className="mt-1 text-sm text-neutral-400">{n.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
