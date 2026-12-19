"use client";

import { useActionState, useEffect, useRef } from "react";
import { createNotice, type AdminState } from "@/app/admin/actions";

const field =
  "mt-1 w-full rounded-sm border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink";

export default function NoticeForm() {
  const [state, action, pending] = useActionState<AdminState, FormData>(
    createNotice,
    undefined,
  );
  const ref = useRef<HTMLFormElement>(null);

  // clear the form after a successful post
  useEffect(() => {
    if (state?.message) ref.current?.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="mt-8 space-y-5">
      <div>
        <label htmlFor="kind" className="text-sm font-medium">
          Kind of notice
        </label>
        <select
          id="kind"
          name="kind"
          defaultValue="announcement"
          className={field}>
          <option value="announcement">Announcement</option>
          <option value="sale">Sale</option>
          <option value="notice">Notice</option>
        </select>
      </div>
      <div>
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <input id="title" name="title" maxLength={120} className={field} />
      </div>
      <div>
        <label htmlFor="body" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="body"
          name="body"
          rows={3}
          maxLength={1000}
          className={field}
        />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-red-800">
          {state.error}
        </p>
      )}
      {state?.message && (
        <p role="status" className="text-sm text-green-900">
          {state.message}
        </p>
      )}

      <button
        disabled={pending}
        className="press min-h-11 rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-wood disabled:opacity-60">
        {pending ? "Posting…" : "Post notice"}
      </button>
    </form>
  );
}
