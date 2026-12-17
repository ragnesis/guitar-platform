"use client";

import { useEffect, useState } from "react";

export default function VideoPlayer({
  title,
  viewerLabel,
}: {
  title: string;
  viewerLabel: string; // later: the learner's name, from the server
}) {
  const [pos, setPos] = useState({ top: 20, left: 20 });

  useEffect(() => {
    const move = () =>
      setPos({ top: 8 + Math.random() * 78, left: 4 + Math.random() * 60 });
    move();
    const id = setInterval(move, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="player-glow relative aspect-video overflow-hidden rounded-sm">
      {/* placeholder for the real video, added in the next phase */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span
          aria-hidden
          className="flex h-16 w-16 items-center justify-center rounded-full bg-honey text-2xl text-paper">
          ▶
        </span>
        <p className="font-display text-2xl font-bold">{title}</p>
        <p className="text-sm text-ink-soft">
          Video arrives with the next phase
        </p>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute select-none text-xs font-medium text-ink/35 transition-all duration-[2000ms] ease-in-out sm:text-sm"
        style={{ top: `${pos.top}%`, left: `${pos.left}%` }}>
        {viewerLabel}
      </span>
    </div>
  );
}
