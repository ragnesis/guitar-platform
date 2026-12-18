import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import SiteHeader from "@/components/SiteHeader";
import ChordChart from "@/components/ChordChart";
import HeroStage from "@/components/HeroStage";
import MagneticLink from "@/components/MagneticLink";
import Marquee from "@/components/Marquee";
import TiltCard from "@/components/TiltCard";
import TrackCard from "@/components/TrackCard";
import Testimonials from "@/components/Testimonials";
import { getCourses } from "@/lib/db";
import { totalMinutes } from "@/lib/format";
import { site } from "@/lib/site";

const FEATURED = 3;

const steps = [
  {
    title: "Watch",
    text: "Short video lessons, one skill at a time, with a free preview before you buy.",
  },
  {
    title: "Practise",
    text: "Chord charts, tabs and notes sit beside the video so you can play along.",
  },
  {
    title: "Keep going",
    text: "Your dashboard shows finished lessons and what to play next.",
  },
];

const tab = `e|--0--0--0--|
B|--1--1--1--|
G|--0--0--0--|
D|--2--2--2--|
A|--3--3--3--|
E|-----------|`;

export default function Home() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <HomeContent />
      </Suspense>
    </main>
  );
}

async function HomeContent() {
  await connection();
  const courses = await getCourses();
  const featured = courses.slice(0, FEATURED);
  const first = courses[0];
  const preview = first?.lessons[1] ?? first?.lessons[0];
  const freeLesson =
    first?.lessons.find((l) => l.isFreePreview) ?? first?.lessons[0];
  const done = first ? Math.min(2, first.lessons.length) : 0;
  const topics = [
    ...new Set(courses.flatMap((c) => c.lessons.map((l) => l.title))),
  ].slice(0, 12);

  const stats = [
    { value: courses.length, label: "courses" },
    {
      value: courses.reduce((n, c) => n + c.lessons.length, 0),
      label: "video lessons",
    },
    {
      value: courses.reduce((n, c) => n + totalMinutes(c), 0),
      label: "minutes of teaching",
    },
  ];

  return (
    <>
      <HeroStage>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-14 pt-16 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:pb-28 lg:pt-24">
          <div>
            <h1 className="font-display text-[clamp(4rem,11vw,8.5rem)] font-black uppercase leading-[0.86] tracking-tight">
              <span className="block overflow-hidden py-[0.03em]">
                <span className="line-in">Learn</span>
              </span>
              <span className="block overflow-hidden py-[0.03em]">
                <span className="line-in" style={{ animationDelay: "90ms" }}>
                  guitar
                </span>
              </span>
              <span className="block overflow-hidden py-[0.03em] text-honey">
                <span className="line-in" style={{ animationDelay: "180ms" }}>
                  properly.
                </span>
              </span>
            </h1>
            <p
              className="rise mt-6 max-w-md text-base leading-relaxed text-ink-soft sm:mt-8 sm:text-lg"
              style={{ animationDelay: "320ms" }}>
              {site.description} Start with a free lesson, then pick a course
              when you are ready.
            </p>
            <div
              className="rise mt-8 flex items-center gap-3 sm:mt-10 sm:gap-4"
              style={{ animationDelay: "400ms" }}>
              <MagneticLink
                href="#courses"
                className="rounded-full bg-honey px-5 py-3 font-semibold text-paper hover:brightness-95 sm:px-7">
                Browse courses
              </MagneticLink>
              {first && freeLesson && (
                <Link
                  href={`/watch/${first.slug}/${freeLesson.id}`}
                  className="press rounded-full border border-ink/30 px-5 py-3 font-semibold hover:border-honey hover:text-honey sm:px-7">
                  <span className="sm:hidden">Free lesson</span>
                  <span className="hidden sm:inline">Watch a free lesson</span>
                </Link>
              )}
            </div>
          </div>

          {first && preview && (
            <aside
              aria-label="Lesson preview"
              className="rise"
              style={{ animationDelay: "480ms" }}>
              <TiltCard className="glow rounded-lg border border-ink/15 bg-paper-deep p-3 sm:p-5">
                <div className="player-glow relative aspect-video overflow-hidden rounded-sm">
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-honey text-xl text-paper sm:h-16 sm:w-16">
                    ▶
                  </span>
                  <p className="absolute bottom-3 left-4 font-display text-xl font-bold sm:text-2xl">
                    {preview.title}
                  </p>
                  <span className="absolute bottom-3 right-4 font-mono text-sm">
                    {preview.duration}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-[auto_1fr] items-start gap-4 sm:mt-5 sm:gap-5">
                  <ChordChart
                    name="C major"
                    frets={["x", 3, 2, 0, 1, 0]}
                    className="w-24 sm:w-32"
                  />
                  <div className="min-w-0">
                    <pre
                      aria-label="C major chord tab"
                      className="overflow-x-auto rounded-sm bg-paper p-2 font-mono text-[10px] leading-4 text-honey-ink sm:p-3 sm:text-xs sm:leading-5">
                      {tab}
                    </pre>
                    <p className="mt-3 font-mono text-xs sm:mt-4 sm:text-sm">
                      Lesson {done} of {first.lessons.length}, {first.title}
                    </p>
                    <div className="mt-2 h-2 rounded-full bg-paper">
                      <div
                        className="h-2 rounded-full bg-honey"
                        style={{
                          width: `${(done / first.lessons.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </aside>
          )}
        </div>
      </HeroStage>

      <Marquee items={topics} />

      <section aria-label="At a glance" className="border-b border-ink/15">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-ink/15 px-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse px-3 py-6 first:pl-0 sm:px-8 sm:py-8">
              <dt className="mt-1 text-xs text-ink-soft sm:text-sm">
                {s.label}
              </dt>
              <dd className="font-display text-4xl font-black text-honey sm:text-7xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="courses"
        className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 sm:py-24">
        <h2 className="font-display text-4xl font-black uppercase leading-[0.9] sm:text-5xl lg:text-7xl">
          Pick your <span className="text-honey">track.</span>
        </h2>
        {courses.length === 0 ? (
          <p className="mt-8 text-ink-soft">New courses are coming soon.</p>
        ) : (
          <>
            <div
              className={`mt-8 grid gap-4 sm:mt-10 ${featured.length > 1 ? "lg:grid-cols-[1.25fr_1fr]" : ""}`}>
              {featured.map((c, i) => (
                <TrackCard
                  key={c.id}
                  course={c}
                  featured={i === 0 && featured.length > 1}
                />
              ))}
            </div>
            <div className="mt-8 flex justify-center sm:mt-10">
              <Link
                href="/courses"
                className="press rounded-full border border-ink/30 px-7 py-3 font-semibold hover:border-honey hover:text-honey">
                {courses.length > featured.length
                  ? `View all ${courses.length} courses`
                  : "See the full catalogue"}
              </Link>
            </div>
          </>
        )}
      </section>

      <section className="bg-paper-deep">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:gap-10 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-4xl font-black uppercase leading-[0.9] sm:text-5xl">
            How a lesson works
          </h2>
          <ol className="space-y-6 sm:space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 sm:gap-6">
                <span className="font-display text-5xl font-black leading-none text-wood sm:text-6xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    {s.title}
                  </h3>
                  <p className="mt-1 max-w-md text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />

      {first && freeLesson && (
        <section className="hero-bg border-t border-ink/15">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center sm:py-28">
            <h2 className="font-display text-4xl font-black uppercase leading-[0.9] sm:text-7xl">
              Your first lesson is free
            </h2>
            <p className="mx-auto mt-5 max-w-md text-ink-soft">
              Watch it and see if the way it is taught suits you.
            </p>
            <div className="mt-8">
              <MagneticLink
                href={`/watch/${first.slug}/${freeLesson.id}`}
                className="rounded-full bg-honey px-8 py-3 font-semibold text-paper hover:brightness-95">
                Start the free lesson
              </MagneticLink>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
