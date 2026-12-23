import { check, Row } from "./model";
export type Dispatch = "email" | "webhook";
export function eventFor(r: Row) {
  const key = [r.id, r.revision].join("-");
  let message = "";
  if (
    ["content_items", "reports", "brand_profiles", "proposals"].includes(
      r.kind,
    ) &&
    r.state === "client_review"
  )
    message = "Your review is requested";
  if (r.kind === "invoices" && r.state === "unpaid")
    message = "An invoice is available";
  if (r.kind === "invoices" && r.state === "paid")
    message = "Payment confirmation is available";
  if (r.kind === "meetings" && ["open", "booked"].includes(r.state))
    message = "Meeting scheduled for " + r.due.replace("T", " ") + " IST";
  if (r.kind === "reports" && r.state === "approved")
    message = "Your monthly report is ready";
  if (r.kind === "content_items" && r.state === "approved")
    message = "Your content has been approved";
  if (!message) return null;
  return {
    id: key,
    organisation: r.organisation_id,
    record: r.id,
    kind: r.kind,
    state: r.state,
    title: r.title,
    message,
  };
}
export function recipients(r: Row, rows: Row[]) {
  if (["proposals", "invoices"].includes(r.kind) || r.state === "booked")
    return r.data.email ? [r.data.email] : [];
  return rows
    .filter(
      (t) =>
        t.kind === "memberships" &&
        t.organisation_id === r.organisation_id &&
        !t.data.revokedUser &&
        ["owner", "member"].includes(t.state),
    )
    .map((t) => t.title);
}
export function envelope(
  r: Row,
  rows: Row[],
  channel: Dispatch,
  email: string,
  base: string,
) {
  const event = eventFor(r);
  check(event, "This item is no longer ready for distribution.");
  const payload = JSON.stringify(event);
  if (channel === "webhook") return { key: "hook-" + event.id, payload };
  check(
    recipients(r, rows).includes(email),
    "The recipient no longer has access.",
  );
  const subject = "Zyreon · " + event.message;
  return {
    key: "email-" + event.id + "-" + email,
    subject,
    payload:
      subject +
      "\n\n" +
      event.title +
      "\n\nOpen your workspace at " +
      base +
      "/login",
  };
}
function escapeIcs(text: string) {
  return text
    .replaceAll("\\", "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}
export function calendarFile(r: Row) {
  const time = Date.parse(r.due + "+05:30");
  check(Number.isFinite(time), "Invalid meeting date.");
  const dt = (n: number) =>
    new Date(n)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Zyreon//Meetings//EN",
    "BEGIN:VEVENT",
    "UID:" + r.id + "@zyreon",
    "DTSTAMP:" + dt(Date.parse(r.created_at)),
    "DTSTART:" + dt(time),
    "DTEND:" + dt(time + 1800000),
    "SUMMARY:" + escapeIcs(r.title),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
