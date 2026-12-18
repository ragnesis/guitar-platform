"use client";

import { useEffect, useRef, useState } from "react";

const STRINGS = 6;
// open-string frequencies, low E to high E
const TUNING = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];
const STORAGE_KEY = "strumly-sound";

type StringState = {
  y: number;
  amp: number;
  px: number;
  t0: number;
  lastPluck: number;
};

export default function HeroStage({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const strings = useRef<StringState[]>([]);
  const size = useRef({ w: 1000, h: 600 });
  const prevY = useRef<number | null>(null);
  const raf = useRef<number | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const master = useRef<AudioNode | null>(null);
  const soundOn = useRef(true);
  const unlockedRef = useRef(false);
  const reduceMotion = useRef(false);
  const [sound, setSound] = useState(true);
  const [unlocked, setUnlocked] = useState(false);

  // browsers only allow audio after a click, tap or key press: this is the moment it is allowed
  async function unlockAudio() {
    if (!audio.current) audio.current = new AudioContext();
    await audio.current.resume();
    unlockedRef.current = true;
    setUnlocked(true);
  }

  // one compressor and gain stage shared by every note, so loud strums do not distort
  function getMaster(ctx: AudioContext) {
    if (!master.current) {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20;
      comp.ratio.value = 6;
      const out = ctx.createGain();
      out.gain.value = 1.6;
      comp.connect(out);
      out.connect(ctx.destination);
      master.current = comp;
    }
    return master.current;
  }

  function playNote(i: number, speed: number) {
    const ctx = audio.current;
    if (!ctx || !soundOn.current || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const freq = TUNING[STRINGS - 1 - i]; // top string is the high E

    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.value = freq;
    const buzz = ctx.createOscillator();
    buzz.type = "sawtooth";
    buzz.frequency.value = freq;
    const buzzGain = ctx.createGain();
    buzzGain.gain.value = 0.35;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.8);

    const gain = ctx.createGain();
    const peak = 0.3 * Math.min(1, 0.4 + speed / 40);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

    body.connect(filter);
    buzz.connect(buzzGain);
    buzzGain.connect(filter);
    filter.connect(gain);
    gain.connect(getMaster(ctx));
    body.start(now);
    buzz.start(now);
    body.stop(now + 1.7);
    buzz.stop(now + 1.7);
  }

  useEffect(() => {
    const el = stage.current;
    if (!el) return;

    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // a visitor who muted once stays muted
    try {
      if (localStorage.getItem(STORAGE_KEY) === "off") {
        soundOn.current = false;
        setSound(false);
      }
    } catch {
      /* storage unavailable: keep the default */
    }

    // the first click or key press anywhere (except on the sound button) unlocks audio
    function unlock(e: Event) {
      const target = e.target as Element | null;
      if (target?.closest?.("[data-sound-toggle]")) return;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      void unlockAudio();
    }
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);

    function layout() {
      const box = el!.getBoundingClientRect();
      size.current = { w: box.width, h: box.height };
      // on phones the hero is very tall, so the strings sit in a band behind the headline and text
      const narrow = box.width < 768;
      const top = narrow ? 84 : box.height * 0.14;
      const gap = narrow ? 52 : box.height * 0.145;
      strings.current = Array.from({ length: STRINGS }, (_, i) => ({
        y: top + i * gap,
        amp: 0,
        px: box.width / 2,
        t0: 0,
        lastPluck: 0,
      }));
      strings.current.forEach((_, i) => draw(i, 0));
    }

    function draw(i: number, offset: number) {
      const p = paths.current[i];
      const s = strings.current[i];
      if (!p || !s) return;
      const { w } = size.current;
      p.setAttribute(
        "d",
        `M 0 ${s.y} Q ${s.px} ${s.y + 2 * offset} ${w} ${s.y}`,
      );
    }

    function tick(now: number) {
      let active = false;
      strings.current.forEach((s, i) => {
        if (s.amp <= 0) return;
        const t = (now - s.t0) / 1000;
        const level = s.amp * Math.exp(-2.4 * t);
        if (level < 0.15) {
          s.amp = 0;
          draw(i, 0);
          const p = paths.current[i];
          if (p) p.style.color = "";
          return;
        }
        active = true;
        const omega = 2 * Math.PI * (5 + (STRINGS - 1 - i) * 0.9);
        draw(i, level * Math.sin(omega * t));
      });
      raf.current = active ? requestAnimationFrame(tick) : null;
    }

    function pluck(i: number, x: number, speed: number) {
      const s = strings.current[i];
      if (!s) return;
      const now = performance.now();
      if (now - s.lastPluck < 120) return;
      s.lastPluck = now;

      if (!reduceMotion.current) {
        s.amp = Math.min(22, 6 + speed * 0.35);
        s.px = x;
        s.t0 = now;
        const p = paths.current[i];
        if (p) p.style.color = "var(--color-honey)";
        if (raf.current === null) raf.current = requestAnimationFrame(tick);
      }
      playNote(i, speed);
    }

    function onMove(e: PointerEvent) {
      const r = el!.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const prev = prevY.current;
      prevY.current = y;
      if (prev === null) return;
      const speed = Math.abs(y - prev);
      strings.current.forEach((s, i) => {
        if ((prev - s.y) * (y - s.y) < 0) pluck(i, x, speed);
      });
    }

    function onDown(e: PointerEvent) {
      const r = el!.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      let best = -1;
      let bestDist = 28;
      strings.current.forEach((s, i) => {
        const d = Math.abs(s.y - y);
        if (d < bestDist) {
          best = i;
          bestDist = d;
        }
      });
      if (best >= 0) pluck(best, x, 14);
    }

    function onLeave() {
      prevY.current = null;
    }

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      ro.disconnect();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerleave", onLeave);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      audio.current?.close();
      audio.current = null;
      master.current = null;
    };
  }, []);

  async function toggleSound() {
    // sound is "on" but the browser has not allowed audio yet: this click is the unlock, not a mute
    if (soundOn.current && !unlockedRef.current) {
      await unlockAudio();
      playNote(2, 18);
      return;
    }

    const next = !soundOn.current;
    soundOn.current = next;
    setSound(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
    if (next) {
      await unlockAudio();
      playNote(2, 18);
    }
  }

  const active = sound && unlocked;
  const label = !sound ? "Sound off" : unlocked ? "Sound on" : "Enable sound";

  return (
    <section ref={stage} className="hero-glow relative overflow-hidden">
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full">
        {Array.from({ length: STRINGS }, (_, i) => (
          <path
            key={i}
            ref={(node) => {
              paths.current[i] = node;
            }}
            fill="none"
            stroke="currentColor"
            strokeWidth={1 + i * 0.25}
            className="text-ink/25"
          />
        ))}
      </svg>
      <div className="relative z-10">{children}</div>

      <button
        type="button"
        data-sound-toggle
        aria-pressed={active}
        onClick={toggleSound}
        className={`press absolute right-4 top-4 z-20 flex min-h-11 items-center gap-2 rounded-full border bg-paper/70 px-4 text-sm font-medium backdrop-blur-sm hover:border-honey hover:text-honey sm:right-6 sm:top-5 ${
          sound && !unlocked
            ? "pulse-ring border-honey text-honey"
            : "border-ink/30"
        }`}>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M3 8v4h3l4 3V5L6 8H3Z" />
          {active ? (
            <>
              <path d="M13 7.5a3.5 3.5 0 0 1 0 5" />
              <path d="M15.5 5a7 7 0 0 1 0 10" />
            </>
          ) : (
            <path d="m13 8 4 4m0-4-4 4" />
          )}
        </svg>
        {label}
      </button>
    </section>
  );
}
