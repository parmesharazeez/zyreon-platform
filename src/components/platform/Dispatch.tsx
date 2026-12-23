import { useState } from "react";
import { Row } from "@/lib/platform/model";
import {
  envelope,
  eventFor,
  recipients,
  Dispatch,
} from "@/lib/platform/events";
import { ref } from "./Review";
export function Outbox({
  items,
  live,
  base,
  demo,
}: {
  items: Row[];
  live: Dispatch[];
  base: string;
  demo: boolean;
}) {
  const [id, choose] = useState(""),
    [channel, setChannel] = useState<Dispatch>("email"),
    [email, to] = useState(""),
    [status, say] = useState(""),
    [pending, busy] = useState(false);
  const candidates = items.filter(eventFor);
  if (!candidates.length)
    return (
      <p className="panel">
        Release a draft, record a meeting or create an invoice to prepare a
        notification.
      </p>
    );
  const item = candidates.find((c) => c.id === id) || candidates[0];
  const options = recipients(item, items);
  const recipient =
    channel === "email" ? (options.includes(email) ? email : options[0]) : "";
  const message =
    channel === "webhook" || recipient
      ? envelope(item, items, channel, recipient, base)
      : null;
  async function submit(real: boolean) {
    if (!message || pending) return;
    if (
      real &&
      !confirm(
        "Send this exact " +
          channel +
          " to " +
          (recipient || "the configured webhook") +
          " now?",
      )
    )
      return;
    busy(true);
    say("");
    try {
      if (demo) {
        say("Simulated. Nothing left this demo.");
        return;
      }
      const res = await fetch("/api/platform/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...ref(item),
          channel,
          email: recipient,
          live: real,
        }),
      });
      const result = await res.json();
      say(
        result.error ||
          (
            {
              simulated: "Simulated. No external delivery.",
              accepted: "Accepted by provider.",
              failed: "Provider rejected delivery. Check settings and retry.",
              uncertain: "Unconfirmed. Check the provider before retrying.",
            } as Record<string, string>
          )[result.status],
      );
    } catch {
      say("No response. Check the audit log before retrying.");
    } finally {
      busy(false);
    }
  }
  return (
    <div className="stack">
      <label>
        Event
        <select
          className="field"
          value={item.id}
          onChange={(e) => {
            choose(e.target.value);
            say("");
            to("");
          }}
        >
          {candidates.map((c) => (
            <option key={c.id} value={c.id}>
              {items.find((v) => v.id === c.organisation_id)?.title || "Agency"}{" "}
              · {c.title} · {c.state}
            </option>
          ))}
        </select>
      </label>
      <label>
        Delivery
        <select
          className="field"
          value={channel}
          onChange={(e) => {
            setChannel(e.target.value as Dispatch);
            say("");
          }}
        >
          <option value="email">Transactional email</option>
          <option value="webhook">Signed webhook</option>
        </select>
      </label>
      {channel === "email" && options.length > 0 && (
        <label>
          Recipient
          <select
            className="field"
            value={recipient}
            onChange={(e) => {
              to(e.target.value);
              say("");
            }}
          >
            {options.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      )}
      {message ? (
        <>
          <p className="panel copy">{message.payload}</p>
          <div className="actions">
            <button
              className="btn"
              disabled={pending}
              onClick={() => submit(false)}
            >
              Simulate delivery
            </button>
            {live.includes(channel) && (
              <button
                className="btn btn--accent"
                disabled={pending}
                onClick={() => submit(true)}
              >
                Send now
              </button>
            )}
            {channel === "email" && (
              <a
                className="underline"
                href={
                  "mailto:" +
                  encodeURIComponent(recipient) +
                  "?subject=" +
                  encodeURIComponent(message.subject || "") +
                  "&body=" +
                  encodeURIComponent(message.payload)
                }
              >
                Open email draft
              </a>
            )}
          </div>
        </>
      ) : (
        <p>No eligible recipients. Invite a client first.</p>
      )}
      {!live.includes(channel) && <p>External delivery is disabled.</p>}
      <p role="status">{status}</p>
    </div>
  );
}
