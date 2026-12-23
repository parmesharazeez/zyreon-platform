import { Row } from "@/lib/platform/model";
import { Send } from "./Forms";
import { ref } from "./Review";
import { useState } from "react";
export default function Calendar({
  rows,
  admin,
  open,
  send,
}: {
  rows: Row[];
  admin: boolean;
  open: (r: Row) => void;
  send: Send;
}) {
  const [view, setView] = useState("Month"),
    [offset, setOffset] = useState(0);
  const [chosen, choose] = useState("");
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
  const keyFor = (date: Date) => date.toISOString().slice(0, 10);
  const dates = Array.from(
    { length },
    (_, i) => new Date(first.getTime() + (i - lead) * 86400000),
  );
  const upcoming = items.filter(
    (r) =>
      view === "List" ||
      (chosen
        ? r.due.startsWith(chosen)
        : r.due.slice(0, 10) >= keyFor(first) &&
          r.due.slice(0, 10) <= keyFor(dates[length - 1])),
  );
  const format = (date: Date, year = false) =>
    date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: year ? "numeric" : undefined,
      timeZone: "UTC",
    });
  const label =
    view === "Month"
      ? first.toLocaleDateString("en-GB", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : format(first) + " – " + format(dates[6], true);
  return (
    <>
      <div className="actions">
        {["Month", "Week", "List"].map((v) => (
          <button
            aria-pressed={view === v}
            className={"btn " + (v === view ? "" : "btn--ghost")}
            key={v}
            onClick={() => {
              choose("");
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
          <div className="line calendar-month">
            <button
              aria-label="Earlier"
              onClick={() => {
                choose("");
                setOffset(offset - 1);
              }}
            >
              ←
            </button>
            <strong>{label}</strong>
            <button
              aria-label="Later"
              onClick={() => {
                choose("");
                setOffset(offset + 1);
              }}
            >
              →
            </button>
          </div>
          <div className="dates agenda-grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <strong key={day}>{day}</strong>
            ))}
            {dates.map((d, i) => {
              const date = keyFor(d),
                events = items.filter((r) => r.due.startsWith(date));
              return i < lead ? (
                <div key={date} />
              ) : (
                <button
                  key={date}
                  aria-pressed={chosen === date}
                  aria-label={format(d, true) + ", " + events.length + " items"}
                  onClick={() => choose(chosen === date ? "" : date)}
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
                  <b
                    className={date === keyFor(new Date(now)) ? "current" : ""}
                  >
                    {d.getUTCDate()}
                  </b>
                  {events.length > 0 && <i aria-hidden />}
                  {events.map((r) => (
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
                </button>
              );
            })}
          </div>
        </>
      )}
      <div className="line day-heading">
        <h2>{chosen ? format(new Date(chosen), true) : "Schedule"}</h2>
        {chosen && (
          <button className="textlink" onClick={() => choose("")}>
            Show all
          </button>
        )}
      </div>
      {upcoming.length === 0 && (
        <p className="panel">
          Nothing planned for{" "}
          {chosen
            ? "this day"
            : view === "List"
              ? "this workspace"
              : "this " + view.toLowerCase()}
          .
        </p>
      )}
      {upcoming.map((r) => (
        <button className="item" key={r.id} onClick={() => open(r)}>
          <strong>{r.title}</strong>
          <span>
            {format(new Date(r.due.slice(0, 10)), view === "List")}{" "}
            {r.due.length > 10 ? r.due.slice(11, 16) + " IST" : ""}
          </span>
        </button>
      ))}
      {admin && (
        <p className="small mt-4">
          Edit publishing times in Studio. On desktop, drag a scheduled post to
          another date.
        </p>
      )}
    </>
  );
}
