"use client";

import { useState } from "react";

export default function ConfirmDelete({
  action,
  id,
  label,
  question,
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: string;
  label: string;
  question: string;
}) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button
        type="button"
        onClick={() => setAsking(true)}
        className="min-h-11 text-sm text-red-800 underline underline-offset-4">
        {label}
      </button>
    );
  }

  return (
    <form action={action} className="flex flex-wrap items-center gap-4 text-sm">
      <input type="hidden" name="id" value={id} />
      <span>{question}</span>
      <button className="min-h-11 font-medium text-red-800 underline underline-offset-4">
        Yes, delete
      </button>
      <button
        type="button"
        onClick={() => setAsking(false)}
        className="min-h-11 underline underline-offset-4">
        Cancel
      </button>
    </form>
  );
}
