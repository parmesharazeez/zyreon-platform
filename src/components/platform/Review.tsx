import { Row, Role } from "@/lib/platform/model";
import { review } from "@/lib/platform/workflow";
import { Input, Send } from "./Forms";
import { useState } from "react";
export const money = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
    v / 100,
  );
export const ref = (r: Row) => ({
  org: r.organisation_id,
  id: r.id,
  revision: r.revision,
});
export function download(name: string, content: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
export function Review({
  r,
  rows,
  send,
  role,
  email,
}: {
  r: Row;
  rows: Row[];
  send: Send;
  role: Role;
  email: string;
}) {
  const admin = role === "admin",
    staff = admin || role === "collaborator",
    proposal = r.kind === "proposals",
    content = r.kind === "content_items",
    client = ["owner", "member"].includes(role);
  const [note, setNote] = useState(""),
    [quote, setQuote] = useState("");
  const target = ref(r);
  const related = rows.filter((v) => v.data.parent === r.id);
  const prev = staff
    ? related.find((v) => v.kind === "content_versions")?.body
    : r.data.previous;
  const brief = rows.find(
    (v) => v.kind === "brand_profiles" && v.state === "approved",
  );
  const checks = review(
    r.body,
    r.data.channel,
    brief?.body.match(/Avoid\s*[•:]\s*(.*)/i)?.[1],
  );
  if (rows.some((v) => v.id !== r.id && v.kind === r.kind && v.body === r.body))
    checks.push("Duplicate draft.");
  return (
    <article>
      <div className="line">
        <span className="label">
          {r.data.channel || r.kind.replaceAll("_", " ")} · v{r.revision}
        </span>
        <span className="signal">
          {r.data.mode} {r.state.replaceAll("_", " ")}
        </span>
      </div>
      <h3>{r.title}</h3>
      {proposal && (
        <p>
          {r.data.email} · {money(r.amount!)} + {Number(r.data.tax) / 100}% tax
        </p>
      )}
      <div className="twos">
        {prev && (
          <div>
            <p className="label">Previous version</p>
            <div className="copy muted">{prev}</div>
          </div>
        )}
        <div>
          <p className="label">{prev ? "Current version" : "Preview"}</p>
          <div
            className="copy"
            onMouseUp={(e) => {
              const sel = window.getSelection();
              if (sel?.anchorNode && e.currentTarget.contains(sel.anchorNode))
                setQuote(sel.toString().slice(0, 250));
            }}
          >
            {r.body}
          </div>
        </div>
      </div>
      {staff &&
        checks.map((c) => (
          <p key={c} className="small">
            Review · {c}
          </p>
        ))}
      {staff &&
        !["archived", "published", "accepted"].includes(r.state) &&
        (admin || r.visibility === "staff") && (
          <details>
            <summary>Edit draft</summary>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send({
                  ...target,
                  op: "edit",
                  body: String(new FormData(e.currentTarget).get("body")),
                });
              }}
            >
              <Input
                type="area"
                name="body"
                label="Saving resets approval and scheduling."
                value={r.body}
              />
              <button className="btn">Save new version</button>
            </form>
          </details>
        )}
      {related
        .filter((v) => v.kind === "comments")
        .map((v) => (
          <div className="panel" key={v.id}>
            <p className="label">
              {v.data.author} · {v.title}
            </p>
            {v.body}
          </div>
        ))}
      {!proposal && (
        <label className="mt-4">
          Comment {quote && "on “" + quote + "”"}
          <textarea
            className="field"
            placeholder={
              client && r.state === "client_review"
                ? "Add a note here to request changes."
                : "Write a comment…"
            }
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={4000}
          />
        </label>
      )}
      <div className="actions">
        {!proposal && note.trim() && (
          <button
            className="btn btn--ghost"
            onClick={async () => {
              if (
                await send({
                  ...target,
                  op: "comment",
                  title: quote,
                  body: note,
                })
              ) {
                setNote("");
                setQuote("");
              }
            }}
          >
            Add comment
          </button>
        )}
        {admin && ["admin_review", "changes_requested"].includes(r.state) && (
          <button
            className="btn btn--accent"
            onClick={() => send({ ...target, op: "release" })}
          >
            Share for approval
          </button>
        )}
        {r.state === "client_review" &&
          (proposal
            ? email === r.data.email && (
                <button
                  className="btn"
                  onClick={() => send({ ...target, op: "accept" })}
                >
                  Accept proposal
                </button>
              )
            : client && (
                <>
                  <button
                    className="btn btn--accent"
                    onClick={() =>
                      send({ ...target, op: "approve", body: note })
                    }
                  >
                    Approve version
                  </button>
                  <button
                    className="btn btn--ghost"
                    disabled={!note.trim()}
                    onClick={() =>
                      send({ ...target, op: "change", body: note })
                    }
                  >
                    Request changes
                  </button>
                </>
              ))}
        {["approved", "scheduled", "published"].includes(r.state) && (
          <button
            className="btn"
            onClick={() => download(r.title + ".txt", r.body)}
          >
            Export text
          </button>
        )}
        {admin && !["accepted", "scheduled", "archived"].includes(r.state) && (
          <button
            className="underline"
            onClick={() => send({ ...target, op: "archive" })}
          >
            Archive
          </button>
        )}
      </div>
      {admin && content && ["approved", "scheduled"].includes(r.state) && (
        <form
          className="mt-4"
          onSubmit={(e) => {
            e.preventDefault();
            send({
              ...target,
              op: "schedule",
              due: String(new FormData(e.currentTarget).get("due")) + "+05:30",
            });
          }}
        >
          <Input
            type="datetime-local"
            name="due"
            label="Publish time · IST"
            value={r.due.slice(0, 16)}
          />
          <button className="btn">Schedule mock post</button>
        </form>
      )}
    </article>
  );
}
