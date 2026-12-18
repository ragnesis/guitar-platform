"use client";

import { useEffect, useRef, useState } from "react";
import { getAudio } from "@/lib/audio";

type Options = {
  running: boolean;
  bpm: number;
  stepsPerBeat: number;
  steps: number;
  onStep: (step: number, time: number, ctx: AudioContext) => void;
};

export function useScheduler({
  running,
  bpm,
  stepsPerBeat,
  steps,
  onStep,
}: Options) {
  const [step, setStep] = useState(-1);
  const latest = useRef({ bpm, stepsPerBeat, steps, onStep });

  useEffect(() => {
    latest.current = { bpm, stepsPerBeat, steps, onStep };
  });

  useEffect(() => {
    if (!running) {
      setStep(-1);
      return;
    }

    let cancelled = false;
    let timer: number | undefined;
    let frame = 0;
    let audio: AudioContext | null = null;
    let next = 0;
    let index = 0;
    const queue: { step: number; time: number }[] = [];

    // queue every step that falls in the next 120 ms
    function schedule() {
      if (!audio) return;
      while (next < audio.currentTime + 0.12) {
        const cfg = latest.current;
        const s = index % cfg.steps;
        cfg.onStep(s, next, audio);
        queue.push({ step: s, time: next });
        next += 60 / cfg.bpm / cfg.stepsPerBeat;
        index += 1;
      }
    }

    // light up each step when its sound actually plays
    function draw() {
      if (audio) {
        while (queue.length && queue[0].time <= audio.currentTime) {
          setStep(queue.shift()!.step);
        }
      }
      frame = requestAnimationFrame(draw);
    }

    getAudio().then((ctx) => {
      if (cancelled) return;
      audio = ctx;
      next = ctx.currentTime + 0.06;
      schedule();
      timer = window.setInterval(schedule, 25);
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearInterval(timer);
      cancelAnimationFrame(frame);
      setStep(-1);
    };
  }, [running]);

  return step;
}
