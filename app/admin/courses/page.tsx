import Link from "next/link";
import { courses } from "@/lib/data";

export default function AdminCourses() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Courses</h1>
        <Link
          href="/admin/courses/new"
          className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-black hover:bg-amber-300">
          + New course
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-neutral-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-900 text-neutral-400">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Level</th>
              <th className="px-5 py-3">Lessons</th>
              <th className="px-5 py-3">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {courses.map((c) => (
              <tr key={c.id}>
                <td className="px-5 py-4 font-medium">{c.title}</td>
                <td className="px-5 py-4">{c.level}</td>
                <td className="px-5 py-4">{c.lessons.length}</td>
                <td className="px-5 py-4">
                  ₹{c.price.toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
