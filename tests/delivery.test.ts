import { test } from "node:test";
import assert from "node:assert/strict";
import {
  signature,
  validateEvent,
  deliver,
} from "../src/lib/platform/delivery";
import { calendarFile, envelope } from "../src/lib/platform/events";
import { row } from "../src/lib/platform/model";
test("events reject substituted bodies and stale timestamps", () => {
  const raw = '{"approved":true}',
    secret = "x".repeat(64);
  const make = (time: string) =>
    new Headers({
      "x-zyreon-timestamp": time,
      "x-zyreon-signature": signature(raw, time, secret),
    });
  const headers = make(String(Math.floor(Date.now() / 1000)));
  validateEvent(raw, headers, secret);
  assert.throws(() => validateEvent(raw + " ", headers, secret));
  assert.throws(() => validateEvent(raw, make("1000000000"), secret));
});
test("outbox requires eligible recipients and human release, simulation sends nothing", async () => {
  const item = row("one", "content_items", "A", {
    state: "client_review",
    body: "private text",
  });
  const owner = row("one", "memberships", "a@example.com", { state: "owner" });
  const stranger = row("two", "memberships", "b@example.com", {
    state: "owner",
  });
  const rows = [owner, stranger];
  assert.throws(() => envelope(item, rows, "email", stranger.title, ""));
  assert.throws(() =>
    envelope(
      { ...item, state: "admin_review" },
      rows,
      "email",
      owner.title,
      "",
    ),
  );
  assert.doesNotMatch(
    envelope(item, rows, "webhook", "", "").payload,
    /private text/,
  );
  assert.equal(
    await deliver(item, rows, "email", owner.title, false),
    "simulated",
  );
});
test("meeting export converts IST and escapes line breaks", () => {
  const out = calendarFile(
    row("one", "meetings", "Check-in\nAgenda", { due: "2027-01-10T15:00" }),
  );
  assert.match(out, /DTSTART:20270110T093000Z/);
  assert.match(out, /DTEND:20270110T100000Z/);
  assert.match(out, /Check-in\\nAgenda/);
});
