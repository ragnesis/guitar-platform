import Link from "next/link"    ;
import { site } from "@/lib/site";

const features = [
  {
    title: "Structured courses",
    text: "Beginner to advanced, lesson by lesson.",
  },
  {
    title: "Notes and tabs",
    text: "Download practice material with every lesson.",
  },
  { title: "Watch anywhere", text: "Pick up exactly where you left off." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold">{site.name}</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/courses" className="hover:text-amber-400">
            Courses
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-amber-400 px-4 py-2 font-medium text-black hover:bg-amber-300">
            Log in
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="text-4xl font-bold sm:text-6xl">{site.tagline}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
          {site.description}
        </p>
        <Link
          href="/courses"
          className="mt-10 inline-block rounded-full bg-amber-400 px-8 py-3 font-semibold text-black hover:bg-amber-300">
          Browse courses
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-24 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-neutral-800 p-6">
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-neutral-400">{f.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
