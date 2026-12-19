import { Suspense } from "react";
import { connection } from "next/server";
import NoticeForm from "@/components/admin/NoticeForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { deleteNotice } from "@/app/admin/actions";
import { getNotices } from "@/lib/db";

export default function AdminNotices() {
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-4xl font-black uppercase">Notices</h1>
      <p className="mt-2 text-ink-soft">
        What you post here appears on every learner's dashboard.
      </p>
      <NoticeForm />

      <h2 className="mt-14 font-display text-3xl font-black uppercase">
        Posted notices
      </h2>
      <Suspense fallback={<p className="mt-4 text-ink-soft">Loading…</p>}>
        <NoticeList />
      </Suspense>
    </div>
  );
}

async function NoticeList() {
  await connection();
  const notices = await getNotices();

  if (notices.length === 0) {
    return (
      <p className="mt-4 text-ink-soft">
        No notices yet. Post your first one above.
      </p>
    );
  }

  return (
    <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
      {notices.map((n) => (
        <li key={n.id} className="py-5">
          <div className="flex items-center justify-between gap-3 text-sm text-ink-soft">
            <span className="capitalize">{n.type}</span>
            <span>{n.date}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold">{n.title}</h3>
          {n.body && <p className="mt-1 text-ink-soft">{n.body}</p>}
          <div className="mt-2">
            <ConfirmDelete
              action={deleteNotice}
              id={n.id}
              label="Delete"
              question="Delete this notice?"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
