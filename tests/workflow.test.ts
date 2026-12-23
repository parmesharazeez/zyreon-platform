import { test } from "node:test";
import assert from "node:assert/strict";
import { row, visible } from "../src/lib/platform/model";
import { merge, transition } from "../src/lib/platform/workflow";
test("two gates, stale approvals, edits and exactly one simulated publication", () => {
  const org = crypto.randomUUID(),
    admin = { uid: "a", email: "a@example.org", admin: true },
    client = { uid: "c", email: "c@example.org", admin: false };
  let r = [
    row(org, "memberships", "Client", {
      data: { user: client.uid },
      state: "owner",
      visibility: "admin",
    }),
  ];
  const draft = {
    op: "add" as const,
    org,
    kind: "content_items" as const,
    title: "Post",
    body: "Review this",
  };
  assert.throws(() => transition(r, admin, draft));
  r.push(row(org, "brand_profiles", "Brief", { state: "approved" }));
  r = merge(r, transition(r, admin, draft));
  const id = r[0].id;
  assert.equal(
    visible(r, client).some((i) => i.id === id),
    false,
  );
  assert.throws(() =>
    transition(r, client, { org, id, op: "release", revision: 1 }),
  );
  r = merge(r, transition(r, admin, { org, id, op: "release", revision: 1 }));
  r = merge(r, transition(r, client, { org, id, op: "approve", revision: 2 }));
  assert.equal(
    transition(r, admin, {
      org,
      id,
      op: "edit",
      body: "Change",
      revision: 3,
    }).find((i) => i.id === id)?.state,
    "admin_review",
  );
  r = merge(
    r,
    transition(r, admin, {
      org,
      id,
      op: "schedule",
      revision: 3,
      due: "2020-01-01T12:00+05:30",
    }),
  );
  const run = {
    org,
    id: r.find((t) => t.kind === "jobs")!.id,
    op: "run" as const,
    revision: 1,
  };
  r = merge(r, transition(r, admin, run));
  assert.throws(() => transition(r, admin, run));
  assert.equal(r.find((i) => i.id === id)?.state, "published");
});

import { connections } from "../src/lib/platform/workflow";
test("each mock integration can fail, retry and disconnect independently", () => {
  const org = crypto.randomUUID(),
    actor = { uid: "founder", admin: true, email: "qa@example.com" };
  let rows = [row(org, "organisations", "Example", { id: org })];
  for (const title of connections)
    for (const state of ["connected", "failed", "connected", "offline"]) {
      rows = merge(
        rows,
        transition(rows, actor, { op: "connect", org, title, state }),
      );
      assert.equal(
        rows.find((r) => r.kind === "integrations" && r.title === title)?.state,
        state,
      );
      assert.ok(rows.find((r) => r.id === org));
    }
});
