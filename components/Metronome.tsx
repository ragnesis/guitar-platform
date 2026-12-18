"use client";

import { useRef, useState } from "react";
import BpmControl from "@/components/BpmControl";
import { click } from "@/lib/audio";
import { useScheduler } from "@/lib/useScheduler";
import { useWakeLock } from "@/lib/useWakeLock";

const BEAT_OPTIONS = [2, 3, 4, 6];

export default function Metronome() {
  const [bpm, setBpm] = useState(90);
  const [beats, setBeats] = useState(4);
  const [running, setRunning] = useState(false);
  const taps = useRef<number[]>([]);

  const step = useScheduler({
    running,
    bpm,
    stepsPerBeat: 1,
    steps: beats,
    onStep: (s, time, ctx) => click(ctx, time, s === 0),
  });

  // the screen stays on while the metronome runs
  useWakeLock(running);

  // tap tempo: the average gap between your last few taps becomes the BPM
  function tap() {
    const now = performance.now();
    const list = taps.current;
    if (list.length && now - list[list.length - 1] > 2000) list.length = 0;
    list.push(now);
    if (list.length > 6) list.shift();
    if (list.length >= 2) {
      const gaps = list.slice(1).map((t, i) => t - list[i]);
      const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
      setBpm(Math.min(220, Math.max(40, Math.round(60000 / avg))));
    }
  }

  return (
    <section
      aria-labelledby="metronome-title"
      className="rounded-lg border border-ink/15 bg-paper-deep p-6 sm:p-8">
      <h2
        id="metronome-title"
        className="font-display text-4xl font-black uppercase leading-none">
        Metronome
      </h2>

      <div className="mt-8">
        <BpmControl bpm={bpm} onChange={setBpm} />
      </div>

      <div className="mt-8 flex items-center justify-center gap-4" aria-hidden>
        {Array.from({ length: beats }, (_, i) => (
          <span
            key={i}
            className={`h-8 w-8 rounded-full transition-transform duration-100 ${
              step === i
                ? i === 0
                  ? "scale-125 bg-honey"
                  : "scale-110 bg-ink"
                : "bg-ink/20"
            }`}
          />
        ))}
      </div>

      <div
        role="group"
        aria-label="Beats per bar"
        className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-1 text-sm text-ink-soft">Beats per bar</span>
        {BEAT_OPTIONS.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={beats === n}
            onClick={() => setBeats(n)}
            className={`press min-h-11 min-w-11 rounded-full border px-4 font-mono ${
              beats === n
                ? "border-honey text-honey"
                : "border-ink/30 hover:border-ink/60"
            }`}>
            {n}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning(!running)}
          className="press min-h-12 rounded-full bg-honey px-9 py-3 font-semibold text-paper hover:brightness-95">
          {running ? "Stop" : "Start"}
        </button>
        <button
          type="button"
          onClick={tap}
          className="press min-h-12 rounded-full border border-ink/30 px-8 py-3 font-semibold hover:border-honey hover:text-honey">
          Tap tempo
        </button>
      </div>
      <p className="mt-3 text-center text-sm text-ink-soft">
        Tap the button along with a song to find its speed.
      </p>

      <p className="sr-only" aria-live="polite">
        {running
          ? `Metronome running at ${bpm} beats per minute`
          : "Metronome stopped"}
      </p>
    </section>
  );
}
    