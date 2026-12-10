"use client";

import { useState, type FormEvent } from "react";
import { notices as initialNotices, type Notice } from "@/lib/data";

export default function AdminNotices() {
  const [items, setItems] = useState<Notice[]>(initialNotices);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    const body = String(data.get("body") ?? "").trim();
    const type = String(data.get("type")) as Notice["type"];
    if (!title) return;

    const newNotice: Notice = {
      id: `n${Date.now()}`,
      type,
      title,
      body,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setItems([newNotice, ...items]);
    e.currentTarget.reset();
  }

  function remove(id: string) {
    setItems(items.filter((n) => n.id !== id));
  }

  const input =
    "w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 outline-none focus:border-amber-400";

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold">Notices</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <select name="type" className={input} defaultValue="announcement">
          <option value="announcement">Announcement</option>
          <option value="sale">Sale</option>
          <option value="notice">Notice</option>
        </select>
        <input name="title" placeholder="Title" required className={input} />
        <textarea
          name="body"
          rows={3}
          placeholder="Message"
          className={input}
        />
        <button className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black hover:bg-amber-300">
          Post notice
        </button>
      </form>

      <ul className="mt-10 space-y-4">
        {items.map((n) => (
          <li key={n.id} className="rounded-2xl border border-neutral-800 p-5">
            <div className="flex items-center justify-between text-xs text-neutral-500">
              <span className="uppercase tracking-wide text-amber-400">
                {n.type}
              </span>
              <span>{n.date}</span>
            </div>
            <h3 className="mt-2 font-semibold">{n.title}</h3>
            <p className="mt-1 text-sm text-neutral-400">{n.body}</p>
            <button
              onClick={() => remove(n.id)}
              className="mt-3 text-sm text-red-400 hover:underline">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
