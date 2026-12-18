"use client";

import { useEffect, useRef, useState } from "react";
import ChordDiagram from "@/components/ChordDiagram";
import { chords, progressions } from "@/lib/chords";
import { strumChord } from "@/lib/audio";

export default function ChordExplorer() {
  const [name, setName] = useState("Am");
  const [sound, setSound] = useState(true);
  const [progId, setProgId] = useState(progressions[0].id);
  const [playing, setPlaying] = useState(false);
  const soundRef = useRef(sound);
  const step = useRef(0);

  const chord = chords.find((c) => c.name === name) ?? chords[0];
  const progression =
    progressions.find((p) => p.id === progId) ?? progressions[0];

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  // steps through the chosen progression, one chord every 1.8 seconds
  useEffect(() => {
    if (!playing) return;
    const list = progression.chords;
    step.current = 0;

    function advance() {
      const next = list[step.current % list.length];
      setName(next);
      const c = chords.find((x) => x.name === next);
      if (c && soundRef.current) void strumChord(c.frets);
      step.current += 1;
    }

    advance();
    const id = setInterval(advance, 1800);
    return () => clearInterval(id);
  }, [playing, progression]);

  function pick(next: string) {
    setPlaying(false);
    setName(next);
    const c = chords.find((x) => x.name === next);
    if (c && sound) void strumChord(c.frets);
  }

  // pressing Strum while sound is off turns sound back on, so the button always does what it says
  function strum() {
    if (!sound) setSound(true);
    void strumChord(chord.frets);
  }

  const chip = (active: boolean) =>
    `press shrink-0 rounded-md border px-4 py-2 font-display text-2xl font-bold ${
      active
        ? "border-honey bg-paper-deep text-honey"
        : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink"
    }`;

  const strumButton = (
    <button
      type="button"
      onClick={strum}
      className="press min-h-11 flex-1 rounded-full bg-honey px-7 py-3 font-semibold text-paper hover:brightness-95 sm:flex-none">
      Strum {chord.name}
    </button>
  );

  const soundButton = (
    <button
      type="button"
      aria-pressed={sound}
      onClick={() => setSound(!sound)}
      className="press min-h-11 rounded-full border border-ink/30 px-6 py-3 font-semibold hover:border-honey hover:text-honey">
      {sound ? "Sound on" : "Sound off"}
    </button>
  );

  return (
    <div className="pb-24 sm:pb-0">
      {/* announces the new chord to screen readers (the visible text below only swaps visibility) */}
      <p className="sr-only" aria-live="polite">
        {chord.full}. {chord.tip}
      </p>

      <div
        role="group"
        aria-label="Choose a chord"
        className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {chords.map((c) => (
          <button
            key={c.name}
            type="button"
            aria-pressed={c.name === name}
            onClick={() => pick(c.name)}
            className={chip(c.name === name)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="glow mt-6 rounded-lg border border-ink/15 bg-paper-deep p-5 sm:p-8">
        <div className="grid grid-cols-[9.5rem_1fr] items-start gap-5 sm:grid-cols-[auto_1fr] sm:gap-12">
          <div className="text-center">
            <p className="font-display text-5xl font-black leading-none text-honey sm:text-7xl">
              {chord.name}
            </p>
            <ChordDiagram
              chord={chord}
              className="mx-auto mt-3 max-w-[150px] sm:max-w-[260px]"
            />
            <p className="mt-1 font-mono text-sm tracking-widest text-ink-soft">
              {chord.frets.map((f) => String(f)).join(" ")}
            </p>
          </div>

          <div>
            {/* every chord's text shares one grid cell, so the cell is as tall as the longest one and nothing below it moves */}
            <div className="grid">
              {chords.map((c) => (
                <div
                  key={c.name}
                  className={`col-start-1 row-start-1 ${c.name === name ? "" : "invisible"}`}>
                  <h2 className="font-display text-3xl font-black uppercase leading-none sm:text-5xl">
                    {c.full}
                  </h2>
                  <p className="mt-3 inline-block rounded-full border border-ink/30 px-3 py-1 text-sm text-ink-soft">
                    {c.level}
                  </p>
                  <p className="mt-4 border-l-4 border-honey pl-4 text-base leading-relaxed sm:text-lg">
                    {c.tip}
                  </p>
                </div>
              ))}
            </div>
            <details className="mt-4 text-sm text-ink-soft">
              <summary className="cursor-pointer underline underline-offset-4">
                How to read the diagram
              </summary>
              <p className="mt-2">
                Fingers: 1 is your index, 2 middle, 3 ring, 4 little. The
                numbers below the diagram run from the low E string to the high
                e string. An x means that string is not played, and 0 means it
                rings open.
              </p>
            </details>
            <div className="mt-6 hidden items-center gap-3 sm:flex">
              {strumButton}
              {soundButton}
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="changes-title"
        className="mt-10 border-t border-ink/15 pt-8">
        <h3
          id="changes-title"
          className="font-display text-3xl font-black uppercase">
          Chord changes
        </h3>
        <p className="mt-2 max-w-md text-ink-soft">
          Pick a progression and press play. Watch how little your fingers have
          to move between shapes.
        </p>

        <div
          role="group"
          aria-label="Choose a progression"
          className="no-scrollbar -mx-6 mt-5 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {progressions.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === progId}
              onClick={() => setProgId(p.id)}
              className={`press shrink-0 rounded-full border px-4 py-2 font-mono text-sm ${
                p.id === progId
                  ? "border-honey text-honey"
                  : "border-ink/30 hover:border-ink/60"
              }`}>
              {p.label}
            </button>
          ))}
        </div>

        {/* same trick: all progression notes share one cell so the Play button never moves */}
        <div className="mt-4 grid">
          {progressions.map((p) => (
            <div
              key={p.id}
              className={`col-start-1 row-start-1 ${p.id === progId ? "" : "invisible"}`}>
              <p className="font-mono text-sm text-ink-soft">
                Pattern: {p.pattern}
              </p>
              {p.songs.length > 0 && (
                <p className="mt-1 text-sm text-ink-soft">
                  <span className="font-semibold text-ink">Heard in:</span>{" "}
                  {p.songs.join(", ")}. Songs are often played in other keys or
                  with a capo, so follow the version your tutor teaches.
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="press min-h-11 rounded-full bg-ink px-7 py-3 font-semibold text-paper hover:bg-wood">
            {playing ? "Pause" : "Play progression"}
          </button>
          <ol
            className="flex gap-2 font-display text-3xl font-black"
            aria-label="Progression order">
            {progression.chords.map((c, i) => (
              <li
                key={`${c}${i}`}
                className={
                  playing && c === name ? "text-honey" : "text-ink/30"
                }>
                {c}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* music-stand bar: big tap targets pinned to the bottom of the phone screen */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-ink/10 bg-paper/90 p-3 backdrop-blur-md sm:hidden">
        {strumButton}
        {soundButton}
      </div>
    </div>
  );
}
