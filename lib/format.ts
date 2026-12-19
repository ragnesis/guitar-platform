import type { Course } from "@/lib/data";

export function totalMinutes(course: Course) {
  const seconds = course.lessons.reduce((sum, lesson) => {
    const [m, s] = lesson.duration.split(":").map(Number);
    return sum + m * 60 + s;
  }, 0);
  return Math.round(seconds / 60);
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
