import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import ChordExplorer from "@/components/ChordExplorer";

export const metadata: Metadata = { title: "Chords" };

export default function ChordsPage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="hero-glow border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-6 py-8 sm:py-16">
          <h1 className="font-display text-6xl font-black uppercase leading-[0.88] sm:text-8xl">
            Chord <span className="text-honey">library.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink-soft">
            Pick a chord to see where your fingers go, then press Strum to hear
            it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-6 sm:py-12">
        <ChordExplorer />
      </section>

      <section className="border-t border-ink/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-14">
          <p className="max-w-md font-display text-4xl font-black uppercase leading-[0.95]">
            Know the shapes? Learn to play with them.
          </p>
          <Link
            href="/courses"
            className="press rounded-full bg-honey px-7 py-3 font-semibold text-paper hover:brightness-95">
            See the courses
          </Link>
        </div>
      </section>
    </main>
  );
}
