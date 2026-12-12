import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { logout } from "@/app/auth/actions";
import { enrollments, getCourse, notices } from "@/lib/data";

const badge = {
  sale: "bg-honey/25 text-honey-ink",
  announcement: "bg-wood/15 text-wood",
  notice: "bg-ink/10 text-ink",
};

export default function DashboardPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-display text-4xl">My dashboard</h1>
          <form action={logout}>
            <button className="rounded-full border border-ink/30 px-4 py-2 text-sm hover:border-ink">Log out</button>
          </form>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-2xl">Continue learning</h2>
            <div className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
              {enrollments.map((e) => {
                const course = getCourse(e.courseSlug);
                if (!course) return null;
                const percent = Math.round((e.completedLessons / course.lessons.length) * 100);
                return (
                  <Link key={e.courseSlug} href={`/courses/${course.slug}`} className="block py-6 hover:bg-paper-deep">
                    <h3 className="font-display text-xl">{course.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">
                      {e.completedLessons} of {course.lessons.length} lessons done
                    </p>
                    <div
                      role="progressbar"
                      aria-label={`${course.title} progress`}
                      aria-valuenow={percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-3 h-2 rounded-full bg-paper-deep"
                    >
                      <div className="h-2 rounded-full bg-wood" style={{ width: `${percent}%` }} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl">Notices</h2>
            <ul className="mt-4 space-y-4">
              {notices.map((n) => (
                <li key={n.id} className="rounded-lg bg-paper-deep p-5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className={`rounded-full px-2 py-0.5 capitalize ${badge[n.type]}`}>{n.type}</span>
                    <span className="text-ink-soft">{n.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg">{n.title}</h3>
                  <p className="mt-1 text-ink-soft">{n.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
