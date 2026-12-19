import Link from "next/link";
import CourseForm from "@/components/admin/CourseForm";

export default function NewCoursePage() {
  return (
    <div>
      <Link
        href="/admin/courses"
        className="text-sm text-ink-soft underline-offset-4 hover:underline">
        All courses
      </Link>
      <h1 className="mt-4 font-display text-4xl font-black uppercase">
        Add a course
      </h1>
      <p className="mt-2 max-w-md text-ink-soft">
        New courses start as drafts. Tick Published when you are ready for
        learners to see it.
      </p>
      <CourseForm />
    </div>
  );
}
