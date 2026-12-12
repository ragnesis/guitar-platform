import type { Course } from "@/lib/data";

export function totalMinutes(course: Course) {
  const seconds = course.lessons.reduce((sum, lesson) => {
    const [m, s] = lesson.duration.split(":").map(Number);
    return sum + m * 60 + s;
  }, 0);
  return Math.round(seconds / 60);
}
