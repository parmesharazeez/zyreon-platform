import { useState } from "react";
import { Row } from "@/lib/platform/model";
import { channels } from "@/lib/platform/workflow";
import { Input, Send } from "./Forms";
import { ref } from "./Review";
export function Explanation({
  lead,
  send,
  ai,
}: {
  lead: Row;
  send: Send;
  ai?: boolean;
}) {
  return (
    <details className="panel" key={lead.revision}>
      <summary>
        Private report · {lead.data.explanationStatus || "Add a note"}
      </summary>
      <p className="small">
        Only a reviewed note appears on the original report. Scores stay fixed.
      </p>
      <button
        className="btn btn--ghost"
        onClick={() =>
          send({
            ...ref(lead),
            op: "explain",
            title: lead.data.primary,
            body: lead.data.tip,
          })
        }
      >
        {ai ? "Draft explanation" : "Generate mock explanation"}
      </button>
      <form
        className="mt-4"
        onSubmit={(e) => {
          e.preventDefault();
          send({
            ...ref(lead),
            op: "release_explanation",
            body: String(new FormData(e.currentTarget).get("note")),
          });
        }}
      >
        <label>
          {lead.data.explanationMode} · Review your note
          <textarea
            className="field"
            required
            name="note"
            maxLength={6000}
            defaultValue={lead.data.explanation || ""}
          />
        </label>
        <button className="btn">Share on private report</button>
      </form>
    </details>
  );
}
const options = {
  planner: "Monthly content plan",
  repurpose: "Adapt approved content",
  outreach: "Personalised outreach",
  research: "Organise sourced notes",
  meeting: "Summarise a meeting",
};
type Task = keyof typeof options;
export function DraftTools({
  org,
  rows,
  send,
  ai,
  meeting = false,
}: {
  org: string;
  rows: Row[];
  send: Send;
  ai?: boolean;
  meeting?: boolean;
}) {
  const [task, setTask] = useState<Task>(meeting ? "meeting" : "planner");
  const choices = rows.filter((r) =>
    task === "meeting"
      ? r.kind === "meetings" && r.body
      : task === "repurpose"
        ? r.kind === "content_items" &&
          ["approved", "scheduled", "published"].includes(r.state)
        : r.kind === "contacts" && r.data.source && r.body,
  );
  const [done, setDone] = useState(false);
  return (
    <details className="panel">
      <summary>
        {meeting ? "Draft meeting summary" : "Plan, research or repurpose"}
      </summary>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setDone(
            await send({
              op: "generate",
              org,
              kind: meeting ? "reports" : "content_items",
              title: String(data.get("title")),
              body: String(data.get("body")),
              task,
              channel: meeting
                ? "Meeting summary"
                : task === "outreach"
                  ? "Outreach"
                  : String(data.get("channel")),
              reference: data.get("reference")?.toString(),
            }),
          );
        }}
      >
        {!meeting && (
          <label>
            Draft type
            <select
              className="field"
              value={task}
              onChange={(e) => {
                setTask(e.target.value as Task);
                setDone(false);
              }}
            >
              {Object.entries(options)
                .filter(([k]) => k !== "meeting")
                .map(([k, label]) => (
                  <option value={k} key={k}>
                    {label}
                  </option>
                ))}
            </select>
          </label>
        )}
        {task !== "planner" && !choices.length ? (
          <p>
            {meeting
              ? "Record a meeting with notes first."
              : task === "repurpose"
                ? "Approve a piece of content first."
                : "In Pipeline, add a contact with notes and an HTTPS source first."}
          </p>
        ) : (
          <>
            {task !== "planner" && (
              <label>
                Reference
                <select className="field" name="reference" required>
                  {choices.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {["research", "outreach"].includes(task) && (
              <p className="small">
                Uses your saved notes and source link. Check facts against the
                source before sharing.
              </p>
            )}
            <Input name="title" label="Title" />
            <Input name="body" type="area" label="Goal or instructions" />
            {!meeting && task !== "outreach" && (
              <label>
                Channel
                <select className="field" name="channel">
                  {channels.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}
            <button className="btn">
              {ai ? "Generate for review" : "Generate mock draft"}
            </button>
            {done && (
              <p role="status">
                Saved to Review queue and {meeting ? "Reports" : "Studio"}.
              </p>
            )}
          </>
        )}
      </form>
    </details>
  );
}
