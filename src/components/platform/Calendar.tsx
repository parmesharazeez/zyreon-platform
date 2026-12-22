import { Row } from "@/lib/platform/model";
import { Send } from "./Forms";
import { ref } from "./Review";
import { useState } from "react";
export default function Calendar({
  rows,
  admin,
  send,
}: {
  rows: Row[];
  admin: boolean;
  send: Send;
}) {
  const [view, setView] = useState("Month"),
    [offset, setOffset] = useState(0);
  const items = rows
    .filter(
      (r) =>
        r.due &&
        [
          "content_items",
          "tasks",
          "milestones",
          "meetings",
          "contacts",
        ].includes(r.kind),
    )
    .sort((a, b) => a.due.localeCompare(b.due));
  const [now] = useState(() => Date.now() + 19800000);
  const first = new Date(now);
  if (view === "Month") {
    first.setUTCDate(1);
    first.setUTCMonth(first.getUTCMonth() + offset);
  }
  const lead = view === "Month" ? first.getUTCDay() : 0;
  if (view === "Week")
    first.setUTCDate(first.getUTCDate() - first.getUTCDay() + 7 * offset);
  const length =
    view === "Month"
      ? new Date(
          Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
        ).getUTCDate() + lead
      : 7;
  return (
    <>
      <div className="actions">
        {["Month", "Week", "List"].map((v) => (
          <button
            className={"btn " + (v === view ? "" : "btn--ghost")}
            key={v}
            onClick={() => {
              setView(v);
              setOffset(0);
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {view !== "List" && (
        <>
          <div className="line my-5">
            <button onClick={() => setOffset(offset - 1)}>← Earlier</button>
            {first.toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
            <button onClick={() => setOffset(offset + 1)}>Later →</button>
          </div>
          <div className="dates">
            {Array.from({ length }, (_, i) => {
              const d = new Date(first.getTime() + (i - lead) * 86400000),
                date = d.toISOString().slice(0, 10);
              return i < lead ? (
                <div key={i} />
              ) : (
                <div
                  key={i}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const r = items.find(
                      (v) => v.id === e.dataTransfer.getData("text/plain"),
                    );
                    if (admin && r?.state === "scheduled")
                      send({
                        ...ref(r),
                        op: "schedule",
                        due: date + r.due.slice(10),
                      });
                  }}
                >
                  {d.toLocaleDateString("en-IN", {
                    weekday: "short",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                  {items
                    .filter((r) => r.due.startsWith(date))
                    .map((r) => (
                      <span
                        key={r.id}
                        draggable={admin && r.state === "scheduled"}
                        onDragStart={(e) =>
                          e.dataTransfer.setData("text/plain", r.id)
                        }
                      >
                        {r.title}
                      </span>
                    ))}
                </div>
              );
            })}
          </div>
        </>
      )}
      {items.length === 0 && <p className="panel">No dates planned yet.</p>}
      {view === "List" &&
        items.map((r) => (
          <p className="item" key={r.id}>
            {r.title}
            <span>{r.due.slice(0, 16).replace("T", " ")} IST</span>
          </p>
        ))}
      {admin && (
        <p className="small mt-4">
          Drag a scheduled post to another date or edit its time in Studio.
        </p>
      )}
    </>
  );
}
