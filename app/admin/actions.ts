"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AdminState = { error?: string; message?: string } | undefined;

const KINDS = ["announcement", "sale", "notice"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

// every action starts here: the caller must be a logged-in admin
async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (profile?.role !== "admin") redirect("/dashboard");
  return supabase;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function readCourse(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "").trim() || title);
  const level = String(formData.get("level") ?? "");
  const priceRaw = String(formData.get("price") ?? "").trim();
  const price = priceRaw === "" ? NaN : Number(priceRaw);
  const description = String(formData.get("description") ?? "").trim();
  const published = formData.get("published") === "on";

  let error: string | undefined;
  if (!title) error = "Enter a course title.";
  else if (title.length > 100) error = "Keep the title under 100 characters.";
  else if (!slug)
    error = "The web address needs at least one letter or number.";
  else if (!LEVELS.includes(level)) error = "Choose a level.";
  else if (!Number.isInteger(price) || price < 0 || price > 1000000)
    error = "Enter the price in whole rupees (0 or more).";
  else if (description.length > 2000)
    error = "Keep the description under 2000 characters.";

  return {
    error,
    values: { title, slug, level, price_inr: price, description, published },
  };
}

export async function createCourse(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  const supabase = await requireAdmin();
  const { error, values } = readCourse(formData);
  if (error) return { error };

  const { data, error: dbError } = await supabase
    .from("courses")
    .insert(values)
    .select("id")
    .single();
  if (dbError) {
    console.error("createCourse failed:", dbError.message);
    return {
      error:
        dbError.code === "23505"
          ? "A course with that web address already exists. Change the address."
          : "Could not save the course. Try again.",
    };
  }

  revalidatePath("/courses");
  revalidatePath("/admin/courses");
  redirect(`/admin/courses/${data.id}`);
}

export async function updateCourse(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { error, values } = readCourse(formData);
  if (error) return { error };

  const { data, error: dbError } = await supabase
    .from("courses")
    .update(values)
    .eq("id", id)
    .select("id");

  if (dbError) {
    console.error("updateCourse failed:", dbError.message);
    return {
      error:
        dbError.code === "23505"
          ? "A course with that web address already exists. Change the address."
          : "Could not save the course. Try again.",
    };
  }
  if (!data?.length) return { error: "That course no longer exists." };

  revalidatePath("/courses");
  revalidatePath("/admin/courses");
  return {
    message: values.published
      ? "Saved. This course is live."
      : "Saved as a draft. Learners cannot see it.",
  };
}

export async function deleteCourse(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { error } = await supabase.from("courses").delete().eq("id", id);
  if (error) console.error("deleteCourse failed:", error.message);

  revalidatePath("/courses");
  revalidatePath("/admin/courses");
  redirect("/admin/courses");
}

export async function createNotice(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  const supabase = await requireAdmin();
  const kind = String(formData.get("kind") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!KINDS.includes(kind)) return { error: "Choose the kind of notice." };
  if (!title) return { error: "Enter a title." };
  if (title.length > 120)
    return { error: "Keep the title under 120 characters." };
  if (body.length > 1000)
    return { error: "Keep the message under 1000 characters." };

  const { error } = await supabase
    .from("notices")
    .insert({ kind, title, body });
  if (error) {
    console.error("createNotice failed:", error.message);
    return { error: "Could not post the notice. Try again." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/admin/notices");
  return { message: "Notice posted. Learners see it on their dashboard." };
}

export async function deleteNotice(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { error } = await supabase.from("notices").delete().eq("id", id);
  if (error) console.error("deleteNotice failed:", error.message);

  revalidatePath("/dashboard");
  revalidatePath("/admin/notices");
}

// "8:30" or "12:05" becomes seconds; anything else is rejected
function parseDuration(text: string) {
  const match = /^(\d{1,3}):([0-5]\d)$/.exec(text.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function readLesson(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const seconds = parseDuration(String(formData.get("duration") ?? ""));
  const free = formData.get("free") === "on";

  let error: string | undefined;
  if (!title) error = "Enter a lesson title.";
  else if (title.length > 120) error = "Keep the title under 120 characters.";
  else if (seconds === null)
    error = "Enter the length as minutes:seconds, for example 8:30.";

  return {
    error,
    values: { title, duration_seconds: seconds ?? 0, is_free_preview: free },
  };
}

export async function addLesson(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  const supabase = await requireAdmin();
  const courseId = String(formData.get("courseId") ?? "");
  const { error, values } = readLesson(formData);
  if (error) return { error };

  // the new lesson goes at the end
  const { data: last } = await supabase
    .from("lessons")
    .select("position")
    .eq("course_id", courseId)
    .order("position", { ascending: false })
    .limit(1);
  const position = (last?.[0]?.position ?? 0) + 1;

  const { error: dbError } = await supabase
    .from("lessons")
    .insert({ ...values, course_id: courseId, position });
  if (dbError) {
    console.error("addLesson failed:", dbError.message);
    return { error: "Could not add the lesson. Try again." };
  }

  revalidatePath(`/admin/courses/${courseId}`);
  return { message: "Lesson added." };
}

export async function updateLesson(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { error, values } = readLesson(formData);
  if (error) return { error };

  const { data, error: dbError } = await supabase
    .from("lessons")
    .update(values)
    .eq("id", id)
    .select("course_id");
  if (dbError) {
    console.error("updateLesson failed:", dbError.message);
    return { error: "Could not save the lesson. Try again." };
  }
  if (!data?.length) return { error: "That lesson no longer exists." };

  revalidatePath(`/admin/courses/${data[0].course_id}`);
  return { message: "Saved." };
}

export async function deleteLesson(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");

  const { data: lesson } = await supabase
    .from("lessons")
    .select("course_id")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("lessons").delete().eq("id", id);
  if (error) console.error("deleteLesson failed:", error.message);

  if (lesson) revalidatePath(`/admin/courses/${lesson.course_id}`);
}

// swaps a lesson with its neighbour, then renumbers the course's lessons 1, 2, 3...
export async function moveLesson(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const step = formData.get("dir") === "up" ? -1 : 1;

  const { data: current } = await supabase
    .from("lessons")
    .select("course_id")
    .eq("id", id)
    .maybeSingle();
  if (!current) return;

  const { data: list } = await supabase
    .from("lessons")
    .select("id, position")
    .eq("course_id", current.course_id)
    .order("position")
    .order("created_at");
  if (!list) return;

  const index = list.findIndex((l) => l.id === id);
  const target = index + step;
  if (index === -1 || target < 0 || target >= list.length) return;

  const reordered = [...list];
  [reordered[index], reordered[target]] = [reordered[target], reordered[index]];

  await Promise.all(
    reordered.map((l, i) =>
      l.position === i + 1
        ? null
        : supabase
            .from("lessons")
            .update({ position: i + 1 })
            .eq("id", l.id),
    ),
  );

  revalidatePath(`/admin/courses/${current.course_id}`);
}
