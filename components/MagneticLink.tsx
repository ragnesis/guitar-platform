"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function MagneticLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const outer = box.current;
    const mover = inner.current;
    if (!outer || !mover) return;

    // only for a real mouse, and only if motion is welcome
    const ok = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!ok.matches) return;

    const RADIUS = 30;

    function onMove(e: PointerEvent) {
      const r = outer!.getBoundingClientRect(); // outer never moves, so there is no feedback loop
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      if (Math.hypot(dx, dy) <= RADIUS) {
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        mover!.style.transition = "transform 0.12s ease-out";
        mover!.style.transform = `translate(${(e.clientX - cx) * 0.22}px, ${(e.clientY - cy) * 0.22}px)`;
      } else {
        mover!.style.transition =
          "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)";
        mover!.style.transform = "";
      }
    }

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <span ref={box} className="inline-block">
      <span ref={inner} className="inline-block">
        <Link
          href={href}
          className={`press group/btn inline-flex items-center gap-2 ${className}`}>
          {children}
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2">
            <path d="M4 10h11m-4-4 4 4-4 4" />
          </svg>
        </Link>
      </span>
    </span>
  );
}
