"use client";

import { useState, type FormEvent } from "react";

export default function ScreeningForm() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [received, setReceived] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || received) return;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/adu-screening", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      const result = await response.json();
      setReceived(response.ok);
      setMessage(result.message);
    } catch {
      setMessage("We couldn’t confirm receipt right now. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4" aria-busy={pending}>
      <label className="grid gap-1">Assessor’s parcel number (APN)
        <input className="rounded border p-2" name="apn" required maxLength={13} placeholder="000-000-00-00" />
      </label>
      <label className="grid gap-1">Email
        <input className="rounded border p-2" name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label className="grid gap-1">Relationship to the property
        <select className="rounded border p-2" name="relationship" required defaultValue="">
          <option value="" disabled>Select one</option>
          <option value="owner">Owner</option>
          <option value="buyer">Prospective buyer</option>
          <option value="representative">Representative</option>
        </select>
      </label>
      <label className="grid gap-1">What are you considering?
        <textarea className="rounded border p-2" name="goal" required minLength={10} maxLength={500} rows={3} />
      </label>
      <label className="grid gap-1">Diligence deadline (optional)
        <input className="rounded border p-2" name="deadline" type="date" />
      </label>
      <p className="text-sm text-slate-600">TruLot uses these details to review this request and contact you about it.</p>
      <button className="rounded bg-slate-900 px-4 py-3 text-white disabled:opacity-60" disabled={pending || received}>
        {pending ? "Submitting…" : "Request an ADU screen"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
