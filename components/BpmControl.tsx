"use client";

export default function BpmControl({
  bpm,
  onChange,
  min = 40,
  max = 220,
}: {
  bpm: number;
  onChange: (bpm: number) => void;
  min?: number;
  max?: number;
}) {
  const set = (v: number) => onChange(Math.min(max, Math.max(min, v)));
  const btn =
    "press flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/30 text-2xl hover:border-honey hover:text-honey";

  return (
    <div>
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <button
          type="button"
          aria-label="Slower by 1"
          onClick={() => set(bpm - 1)}
          className={btn}>
          −
        </button>
        <output className="min-w-[3.5ch] text-center font-display text-7xl font-black leading-none text-honey sm:text-8xl">
          {bpm}
        </output>
        <button
          type="button"
          aria-label="Faster by 1"
          onClick={() => set(bpm + 1)}
          className={btn}>
          +
        </button>
      </div>
      <p className="mt-1 text-center font-mono text-sm text-ink-soft">
        beats per minute
      </p>
      <input
        type="range"
        min={min}
        max={max}
        value={bpm}
        onChange={(e) => set(Number(e.target.value))}
        aria-label="Tempo in beats per minute"
        className="mt-6 w-full accent-honey"
      />
    </div>
  );
}
