"use client";

import { useState } from "react";
import BpmControl from "@/components/BpmControl";
import { chords } from "@/lib/chords";
import { click, strumAt } from "@/lib/audio";
import { useScheduler } from "@/lib/useScheduler";
import { useWakeLock } from "@/lib/useWakeLock";

type Cell = "D" | "U" | "-";

const COUNT = ["1", "&", "2", "&", "3", "&", "4", "&"];
const PLAY_CHORDS = ["Am", "C", "G", "Em"];

const PATTERNS: { id: string; name: string; cells: Cell[]; note: string }[] = [
  {
    id: "steady",
    name: "Steady downs",
    cells: ["D", "-", "D", "-", "D", "-", "D", "-"],
    note: "One down strum on every beat. Start here and keep the rhythm even.",
  },
  {
    id: "down-up",
    name: "Down-up",
    cells: ["D", "U", "D", "U", "D", "U", "D", "U"],
    note: "Your hand swings down on the numbers and up on the ands, without stopping.",
  },
  {
    id: "folk",
    name: "Down, down-up, up-down-up",
    cells: ["D", "-", "D", "U", "-", "U", "D", "U"],
    note: "A very common pattern in pop and folk songs. Keep your hand swinging, even where a strum is skipped.",
  },
  {
    id: "offbeat",
    name: "Off-beat upstrokes",
    cells: ["-", "U", "-", "U", "-", "U", "-", "U"],
    note: "Short strums on every and. This off-beat feel is often heard in reggae.",
  },
];

function Arrow({ dir }: { dir: "D" | "U" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round">
      {dir === "D" ? (
        <path d="M10 3v14m-5-5 5 5 5-5" />
      ) : (
        <path d="M10 17V3m-5 5 5-5 5 5" />
      )}
    </svg>
  );
}

export default function StrumPatterns() {
  const [bpm, setBpm] = useState(80);
  const [patternId, setPatternId] = useState(PATTERNS[0].id);
  const [chordName, setChordName] = useState("Am");
  const [running, setRunning] = useState(false);

  const pattern = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];
  const chord = chords.find((c) => c.name === chordName) ?? chords[0];

  const step = useScheduler({
    running,
    bpm,
    stepsPerBeat: 2,
    steps: 8,
    onStep: (s, time, ctx) => {
      if (s % 2 === 0) click(ctx, time, s === 0, 0.25);
      const cell = pattern.cells[s];
      if (cell === "D") strumAt(ctx, chord.frets, time, "down");
      if (cell === "U") strumAt(ctx, chord.frets, time, "up");
    },
  });

  useWakeLock(running);

  const chip = (active: boolean) =>
    `press min-h-11 shrink-0 rounded-full border px-4 text-sm ${
      active ? "border-honey text-honey" : "border-ink/30 hover:border-ink/60"
    }`;

  return (
    <section
      aria-labelledby="strum-title"
      className="rounded-lg border border-ink/15 bg-paper-deep p-6 sm:p-8">
      <h2
        id="strum-title"
        className="font-display text-4xl font-black uppercase leading-none">
        Strumming patterns
      </h2>

      <div
        role="group"
        aria-label="Choose a pattern"
        className="no-scrollbar -mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === patternId}
            onClick={() => setPatternId(p.id)}
            className={chip(p.id === patternId)}>
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div
          className="grid grid-cols-8 gap-1.5 text-center font-mono text-sm sm:gap-2"
          aria-hidden>
          {COUNT.map((c, i) => (
            <span
              key={i}
              className={c === "&" ? "text-ink-soft" : "font-bold text-ink"}>
              {c}
            </span>
          ))}
        </div>
        <ol
          className="mt-2 grid grid-cols-8 gap-1.5 sm:gap-2"
          aria-label="Strumming pattern, eight steps">
          {pattern.cells.map((cell, i) => (
            <li
              key={i}
              aria-label={`${COUNT[i] === "&" ? "and" : "beat " + COUNT[i]}: ${cell === "D" ? "down" : cell === "U" ? "up" : "no strum"}`}
              className={`flex aspect-[3/4] items-center justify-center rounded-md border ${
                step === i
                  ? "border-honey bg-honey text-paper"
                  : "border-ink/15 bg-paper"
              } ${cell === "-" && step !== i ? "text-ink/25" : ""}`}>
              {cell === "-" ? <span aria-hidden>·</span> : <Arrow dir={cell} />}
            </li>
          ))}
        </ol>
        <p className="mt-2 text-sm text-ink-soft">
          Arrows show the direction of your strumming hand. A dot means the hand
          swings past without strumming.
        </p>
      </div>

      {/* all notes share one cell so the controls below never move */}
      <div className="mt-4 grid">
        {PATTERNS.map((p) => (
          <p
            key={p.id}
            className={`col-start-1 row-start-1 text-ink-soft ${p.id === patternId ? "" : "invisible"}`}>
            {p.note}
          </p>
        ))}
      </div>

      <div
        role="group"
        aria-label="Chord to strum"
        className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-ink-soft">Chord</span>
        {PLAY_CHORDS.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === chordName}
            onClick={() => setChordName(c)}
            className={`${chip(c === chordName)} font-display text-xl font-bold`}>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <BpmControl bpm={bpm} onChange={setBpm} min={40} max={160} />
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setRunning(!running)}
          className="press min-h-12 rounded-full bg-honey px-9 py-3 font-semibold text-paper hover:brightness-95">
          {running ? "Stop" : "Play pattern"}
        </button>
      </div>
    </section>
  );
}
