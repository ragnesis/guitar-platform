import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import { logout } from "@/app/auth/actions";
import { getNotices } from "@/lib/db";

const badge = {
  sale: "bg-honey/25 text-honey-ink",
  announcement: "bg-wood/15 text-wood",
  notice: "bg-ink/10 text-ink",
};

export default function DashboardPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-display text-4xl font-black uppercase">
            My dashboard
          </h1>
          <form action={logout}>
            <button className="press min-h-11 rounded-full border border-ink/30 px-4 py-2 text-sm hover:border-ink">
              Log out
            </button>
          </form>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl font-black uppercase">
              Continue learning
            </h2>
            <div className="mt-4 rounded-lg border border-ink/15 bg-paper-deep p-6">
              <p className="font-display text-2xl font-bold">
                You have not started a course yet.
              </p>
              <p className="mt-2 max-w-md text-ink-soft">
                Every course begins with a free preview lesson. Pick one and
                your progress will show up here.
              </p>
              <Link
                href="/courses"
                className="press mt-5 inline-block rounded-full bg-honey px-6 py-3 font-semibold text-paper hover:brightness-95">
                Browse courses
              </Link>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-black uppercase">
              Notices
            </h2>
            <Suspense fallback={<p className="mt-4 text-ink-soft">Loading…</p>}>
              <NoticeFeed />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}

async function NoticeFeed() {
  await connection();
  const notices = await getNotices();

  if (notices.length === 0) {
    return <p className="mt-4 text-ink-soft">Nothing new right now.</p>;
  }

  return (
    <ul className="mt-4 space-y-4">
      {notices.map((n) => (
        <li key={n.id} className="rounded-lg bg-paper-deep p-5">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span
              className={`rounded-full px-2 py-0.5 capitalize ${badge[n.type]}`}>
              {n.type}
            </span>
            <span className="text-ink-soft">{n.date}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold">{n.title}</h3>
          {n.body && <p className="mt-1 text-ink-soft">{n.body}</p>}
        </li>
      ))}
    </ul>
  );
}
