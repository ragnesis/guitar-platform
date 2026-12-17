"use client";

import { useState } from "react";
import CourseCard from "@/components/CourseCard";
import type { Course } from "@/lib/data";

const ORDER = ["Beginner", "Intermediate", "Advanced"];

export default function CourseCatalog({ courses }: { courses: Course[] }) {
  const levels = ORDER.filter((l) => courses.some((c) => c.level === l));
  const [level, setLevel] = useState("All");
  const shown =
    level === "All" ? courses : courses.filter((c) => c.level === level);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {["All", ...levels].map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={level === l}
            onClick={() => setLevel(l)}
            className={`press rounded-full border px-5 py-2 text-sm font-medium ${
              level === l
                ? "border-honey bg-honey text-paper"
                : "border-ink/30 hover:border-honey hover:text-honey"
            }`}>
            {l}
          </button>
        ))}
        <p
          aria-live="polite"
          className="ml-auto font-mono text-sm text-ink-soft">
          Showing {shown.length} of {courses.length}
        </p>
      </div>
      <div className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
        {shown.map((c, i) => (
          <CourseCard key={c.id} course={c} index={i} />
        ))}
      </div>
    </div>
  );
}
