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
        <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-28 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-24">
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
              className="rise mt-8 max-w-md text-lg leading-relaxed text-ink-soft"
              style={{ animationDelay: "320ms" }}>
              {site.description} Start with a free lesson, then pick a course
              when you are ready.
            </p>
            <div
              className="rise mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "400ms" }}>
              <MagneticLink
                href="#courses"
                className="rounded-full bg-honey px-7 py-3 font-semibold text-paper hover:brightness-95">
                Browse courses
              </MagneticLink>
              {first && freeLesson && (
                <Link
                  href={`/watch/${first.slug}/${freeLesson.id}`}
                  className="press rounded-full border border-ink/30 px-7 py-3 font-semibold hover:border-honey hover:text-honey">
                  Watch a free lesson
                </Link>
              )}
            </div>
          </div>

          {first && preview && (
            <aside
              aria-label="Lesson preview"
              className="rise"
              style={{ animationDelay: "480ms" }}>
              <TiltCard className="glow rounded-lg border border-ink/15 bg-paper-deep p-4 sm:p-5">
                <div className="player-glow relative aspect-video overflow-hidden rounded-sm">
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-honey text-xl text-paper">
                    ▶
                  </span>
                  <p className="absolute bottom-3 left-4 font-display text-2xl font-bold">
                    {preview.title}
                  </p>
                  <span className="absolute bottom-3 right-4 font-mono text-sm">
                    {preview.duration}
                  </span>
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start">
                  <ChordChart name="C major" frets={["x", 3, 2, 0, 1, 0]} />
                  <div>
                    <pre
                      aria-label="C major chord tab"
                      className="overflow-x-auto rounded-sm bg-paper p-3 font-mono text-xs leading-5 text-honey-ink">
                      {tab}
                    </pre>
                    <p className="mt-4 font-mono text-sm">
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
              className="flex flex-col-reverse px-4 py-8 first:pl-0 sm:px-8">
              <dt className="mt-1 text-sm text-ink-soft">{s.label}</dt>
              <dd className="font-display text-5xl font-black text-honey sm:text-7xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="courses"
        className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="font-display text-5xl font-black uppercase leading-[0.9] sm:text-7xl">
          Pick your <span className="text-honey">track.</span>
        </h2>
        {courses.length === 0 ? (
          <p className="mt-8 text-ink-soft">New courses are coming soon.</p>
        ) : (
          <>
            <div
              className={`mt-10 grid gap-4 ${featured.length > 1 ? "lg:grid-cols-[1.25fr_1fr]" : ""}`}>
              {featured.map((c, i) => (
                <TrackCard
                  key={c.id}
                  course={c}
                  featured={i === 0 && featured.length > 1}
                />
              ))}
            </div>
            <div className="mt-10 flex justify-center">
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
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-5xl font-black uppercase leading-[0.9]">
            How a lesson works
          </h2>
          <ol className="space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-6">
                <span className="font-display text-6xl font-black leading-none text-wood">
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
          <div className="mx-auto max-w-6xl px-6 py-28 text-center">
            <h2 className="font-display text-5xl font-black uppercase leading-[0.9] sm:text-7xl">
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
