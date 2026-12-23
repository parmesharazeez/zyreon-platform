import { test } from "node:test";
import assert from "node:assert/strict";
import { agency, row, visible } from "../src/lib/platform/model";
import { transition, merge } from "../src/lib/platform/workflow";
import { customer, founder } from "../src/lib/platform/demo";
test("revocation clears team, pending invitations, files and named buyer access together", () => {
  const org = crypto.randomUUID();
  const member = row(org, "memberships", customer.email, {
    state: "owner",
    visibility: "admin",
    data: { user: customer.uid },
  });
  const data = { email: customer.email };
  const items = [
    member,
    row(org, "invitations", "invite", {
      visibility: "admin",
      state: "pending",
      data,
    }),
    row(org, "documents", "test"),
    row(org, "invoices", "test", { visibility: "buyer", data }),
  ];
  const action = { org, op: "revoke" as const, id: member.id, revision: 1 };
  assert.throws(() => transition(items, customer, action));
  const after = merge(items, transition(items, founder, action));
  assert.equal(visible(after, customer).length, 0);
  assert.equal(after.find((r) => r.kind === "invitations")?.state, "revoked");
});
test("slots require founder and a unique future time", () => {
  const a = { op: "slot" as const, org: agency, due: "2099-01-01T14:30" };
  assert.throws(() => transition([], customer, a));
  assert.throws(() =>
    transition([], founder, { ...a, due: "2000-01-01T14:30" }),
  );
  const rows = transition([], founder, a);
  assert.throws(() => transition(rows, founder, a));
  assert.equal(rows[0].visibility, "admin");
});
