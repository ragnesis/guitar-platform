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

  const chip = (active: boolean) =>
    `press rounded-md border px-4 py-2 font-display text-2xl font-bold ${
      active
        ? "border-honey bg-paper-deep text-honey"
        : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink"
    }`;

  return (
    <div>
      <div
        role="group"
        aria-label="Choose a chord"
        className="flex flex-wrap gap-2">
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

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glow flex flex-col items-center rounded-lg border border-ink/15 bg-paper-deep p-8">
          <p className="font-display text-7xl font-black text-honey">
            {chord.name}
          </p>
          <div className="mt-4 flex w-full justify-center">
            <ChordDiagram chord={chord} />
          </div>
          <p className="mt-2 font-mono text-lg tracking-widest text-ink-soft">
            {chord.frets.map((f) => String(f)).join(" ")}
          </p>
        </div>

        <div>
          <div aria-live="polite">
            <h2 className="font-display text-5xl font-black uppercase leading-none">
              {chord.full}
            </h2>
            <p className="mt-3 inline-block rounded-full border border-ink/30 px-3 py-1 text-sm text-ink-soft">
              {chord.level}
            </p>
          </div>

          <p className="mt-6 border-l-4 border-honey pl-5 text-lg leading-relaxed">
            {chord.tip}
          </p>
          <p className="mt-4 text-sm text-ink-soft">
            Fingers: 1 is your index, 2 middle, 3 ring, 4 little. The numbers
            under the diagram run from the low E string to the high e string. An
            x means that string is not played, and 0 means it rings open.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void strumChord(chord.frets)}
              className="press rounded-full bg-honey px-7 py-3 font-semibold text-paper hover:brightness-95">
              Strum {chord.name}
            </button>
            <button
              type="button"
              aria-pressed={sound}
              onClick={() => setSound(!sound)}
              className="press rounded-full border border-ink/30 px-6 py-3 font-semibold hover:border-honey hover:text-honey">
              {sound ? "Sound on" : "Sound off"}
            </button>
          </div>

          <div className="mt-12 border-t border-ink/15 pt-8">
            <h3 className="font-display text-3xl font-black uppercase">
              Chord changes
            </h3>
            <p className="mt-2 max-w-md text-ink-soft">
              Pick a progression and press play. Watch how little your fingers
              have to move between shapes.
            </p>
            <div
              role="group"
              aria-label="Choose a progression"
              className="mt-5 flex flex-wrap gap-2">
              {progressions.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={p.id === progId}
                  onClick={() => setProgId(p.id)}
                  className={`press rounded-full border px-4 py-2 font-mono text-sm ${
                    p.id === progId
                      ? "border-honey text-honey"
                      : "border-ink/30 hover:border-ink/60"
                  }`}>
                  {p.label}
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying(!playing)}
                className="press rounded-full bg-ink px-7 py-3 font-semibold text-paper hover:bg-wood">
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
          </div>
        </div>
      </div>
    </div>
  );
}
