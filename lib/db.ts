import { createClient } from "@/lib/supabase/server";
import type { Course, Lesson, Notice } from "@/lib/data";

type LessonRow = {
  id: string;
  title: string;
  duration_seconds: number;
  position: number;
  is_free_preview: boolean;
};

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  level: Course["level"];
  price_inr: number;
  description: string | null;
  lessons: LessonRow[];
};

type NoticeRow = {
  id: string;
  kind: Notice["type"];
  title: string;
  body: string;
  created_at: string;
};

function toDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function toCourse(row: CourseRow): Course {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    level: row.level,
    price: row.price_inr,
    description: row.description ?? "",
    lessons: [...row.lessons]
      .sort((a, b) => a.position - b.position)
      .map(
        (l): Lesson => ({
          id: l.id,
          title: l.title,
          duration: toDuration(l.duration_seconds),
          isFreePreview: l.is_free_preview,
        }),
      ),
  };
}

const COURSE_COLUMNS =
  "id, slug, title, level, price_inr, description, lessons(id, title, duration_seconds, position, is_free_preview)";

export async function getCourses(): Promise<Course[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("courses")
    .select(COURSE_COLUMNS)
    .eq("published", true)
    .order("created_at");

  if (error) {
    console.error("getCourses failed:", error.message);
    return [];
  }
  return (data as unknown as CourseRow[]).map(toCourse);
}

export async function getCourse(slug: string): Promise<Course | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("courses")
    .select(COURSE_COLUMNS)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("getCourse failed:", error.message);
    return undefined;
  }
  return data ? toCourse(data as unknown as CourseRow) : undefined;
}

export async function getNotices(): Promise<Notice[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("notices")
    .select("id, kind, title, body, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getNotices failed:", error.message);
    return [];
  }
  return (data as NoticeRow[]).map((n) => ({
    id: n.id,
    type: n.kind,
    title: n.title,
    body: n.body,
    date: new Date(n.created_at).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  }));
}
