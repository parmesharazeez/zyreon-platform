"use client";
import EmailLink from "@/components/ui/EmailLink";
import { useState } from "react";
export function Book({
  token,
  times,
  reserved,
}: {
  token: string;
  times: { id: string; due: string }[];
  reserved?: string;
}) {
  const [due, setDue] = useState(reserved),
    [message, say] = useState(""),
    [saving, busy] = useState(false);
  if (due)
    return (
      <div className="surface-stone p-6 mt-8" role="status">
        <p className="label">Review reserved</p>
        <h3>{due.replace("T", " ")} IST</h3>
        <p>Save this link. Parmeshar will arrange the call details with you.</p>
      </div>
    );
  if (!times.length)
    return (
      <EmailLink className="btn btn--accent" subject="Diagnostic review call">
        Request a review call by email
      </EmailLink>
    );
  return (
    <form
      className="surface-stone p-6 mt-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const id = new FormData(e.currentTarget).get("slot");
        busy(true);
        try {
          const res = await fetch("/api/assessment/book", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });
          const data = await res.json();
          if (res.ok) setDue(data.due);
          else say(data.error);
        } catch {
          say("Could not reserve a time. Try again.");
        } finally {
          busy(false);
        }
      }}
    >
      <label>
        Choose a 30-minute review with Parmeshar · IST
        <select required name="slot" className="field">
          {times.map((t) => (
            <option key={t.id} value={t.id}>
              {t.due.replace("T", " ")}
            </option>
          ))}
        </select>
      </label>
      <button className="btn btn--accent mt-5" disabled={saving}>
        {saving ? "Reserving…" : "Reserve this time"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
