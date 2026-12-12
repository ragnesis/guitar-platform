"use client";

import { useState, type FormEvent } from "react";
import { notices as initialNotices, type Notice } from "@/lib/data";

const field = "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

export default function AdminNotices() {
  const [items, setItems] = useState<Notice[]>(initialNotices);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    const body = String(data.get("body") ?? "").trim();
    const type = String(data.get("type")) as Notice["type"];
    if (!title) return;

    const notice: Notice = {
      id: `n${Date.now()}`,
      type,
      title,
      body,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    };
    setItems([notice, ...items]);
    e.currentTarget.reset();
  }

  function remove(id: string) {
    setItems(items.filter((n) => n.id !== id));
    setConfirmId(null);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-4xl">Notices</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="type" className="text-sm font-medium">Kind of notice</label>
          <select id="type" name="type" defaultValue="announcement" className={field}>
            <option value="announcement">Announcement</option>
            <option value="sale">Sale</option>
            <option value="notice">Notice</option>
          </select>
        </div>
        <div>
          <label htmlFor="title" className="text-sm font-medium">Title</label>
          <input id="title" name="title" required className={field} />
        </div>
        <div>
          <label htmlFor="body" className="text-sm font-medium">Message</label>
          <textarea id="body" name="body" rows={3} className={field} />
        </div>
        <button className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood">Post notice</button>
      </form>

      <h2 className="mt-14 font-display text-2xl">Posted notices</h2>
      {items.length === 0 ? (
        <p className="mt-4 text-ink-soft">No notices yet. Post your first one above.</p>
      ) : (
        <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
          {items.map((n) => (
            <li key={n.id} className="py-5">
              <div className="flex items-center justify-between gap-3 text-sm text-ink-soft">
                <span className="capitalize">{n.type}</span>
                <span>{n.date}</span>
              </div>
              <h3 className="mt-2 font-display text-xl">{n.title}</h3>
              <p className="mt-1 text-ink-soft">{n.body}</p>
              {confirmId === n.id ? (
                <p className="mt-3 flex items-center gap-4 text-sm">
                  Delete this notice?
                  <button onClick={() => remove(n.id)} className="font-medium text-red-800 underline underline-offset-4">
                    Yes, delete
                  </button>
                  <button onClick={() => setConfirmId(null)} className="underline underline-offset-4">Cancel</button>
                </p>
              ) : (
                <button
                  onClick={() => setConfirmId(n.id)}
                  className="mt-3 text-sm text-red-800 underline underline-offset-4"
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
