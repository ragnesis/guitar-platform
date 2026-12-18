"use client";

import { useState } from "react";
import { useWakeLock } from "@/lib/useWakeLock";

export default function KeepAwake() {
  const [on, setOn] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const { active, supported } = useWakeLock(on, attempt);

  if (!supported) return null;

  function click() {
    // switched on but the phone refused: tapping retries instead of switching off
    if (on && !active) setAttempt((a) => a + 1);
    else setOn(!on);
  }

  return (
    <button
      type="button"
      aria-pressed={on && active}
      onClick={click}
      className="press mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/30 px-4 text-sm hover:border-honey hover:text-honey">
      <span
        aria-hidden
        className={`h-2.5 w-2.5 rounded-full ${active ? "bg-emerald" : "bg-ink/30"}`}
      />
      {active
        ? "Screen stays on"
        : on
          ? "Tap to keep screen on"
          : "Screen may dim"}
    </button>
  );
}
