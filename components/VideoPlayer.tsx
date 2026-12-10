"use client";

import { useEffect, useState } from "react";

export default function VideoPlayer({
  title,
  viewerLabel,
}: {
  title: string;
  viewerLabel: string; // later: the learner's name or phone, from the server
}) {
  const [pos, setPos] = useState({ top: 20, left: 20 });

  useEffect(() => {
    const move = () =>
      setPos({
        top: 8 + Math.random() * 78,
        left: 4 + Math.random() * 60,
      });
    move();
    const id = setInterval(move, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-800">
      {/* placeholder for the real video, added in Phase 4 */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl text-black">
          ▶
        </div>
        <p className="text-sm">{title}</p>
      </div>

      {/* moving watermark */}
      <span
        className="pointer-events-none absolute select-none text-xs font-medium text-white/30 transition-all duration-[2000ms] ease-in-out sm:text-sm"
        style={{ top: `${pos.top}%`, left: `${pos.left}%` }}>
        {viewerLabel}
      </span>
    </div>
  );
}
