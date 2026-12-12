import Link from "next/link";
import { courses } from "@/lib/data";

export default function AdminCourses() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl">Courses</h1>
        <Link href="/admin/courses/new" className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper hover:bg-wood">
          Add a course
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full max-w-4xl text-left">
          <caption className="sr-only">All courses</caption>
          <thead className="border-b border-ink/30 text-sm text-ink-soft">
            <tr>
              <th scope="col" className="py-3 pr-4 font-medium">Title</th>
              <th scope="col" className="py-3 pr-4 font-medium">Level</th>
              <th scope="col" className="py-3 pr-4 font-medium">Lessons</th>
              <th scope="col" className="py-3 font-medium">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/15">
            {courses.map((c) => (
              <tr key={c.id}>
                <th scope="row" className="py-4 pr-4 font-display text-lg font-normal">{c.title}</th>
                <td className="py-4 pr-4">{c.level}</td>
                <td className="py-4 pr-4">{c.lessons.length}</td>
                <td className="py-4">₹{c.price.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
