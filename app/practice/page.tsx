import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Metronome from "@/components/Metronome";
import StrumPatterns from "@/components/StrumPatterns";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <main id="main" className="min-h-screen">
      <SiteHeader />
      <section className="hero-glow border-b border-ink/15">
        <div className="mx-auto max-w-6xl px-6 py-8 sm:py-16">
          <h1 className="font-display text-6xl font-black uppercase leading-[0.88] sm:text-8xl">
            Practice <span className="text-honey">tools.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink-soft">
            A metronome and strumming patterns for your daily practice. Your
            screen stays on while they run.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-8 px-6 py-8 sm:py-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8 lg:space-y-0">
        <Metronome />
        <StrumPatterns />
      </div>
    </main>
  );
}
