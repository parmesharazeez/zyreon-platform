import { reconcile } from "../src/lib/platform/reconcile";
import { test } from "node:test";
import assert from "node:assert/strict";
import { agency, Actor, row } from "../src/lib/platform/model";
import { transition, Action } from "../src/lib/platform/workflow";
import {
  transaction,
  system,
  list,
  insert,
  update,
  token,
  hash,
} from "../src/lib/platform/server";

test(
  "preview Postgres journey with rollback",
  { skip: process.env.TEST_PREVIEW_DB !== "1" },
  async () => {
    const org = crypto.randomUUID();
    const client = {
      uid: crypto.randomUUID(),
      email: "client-" + org + "@example.com",
      admin: false,
    };
    const rollback = new Error("rollback test transaction");
    await assert.rejects(
      transaction(system, async (sql) => {
        async function as(actor: Actor) {
          await sql`select set_config('zyreon.uid',${actor.uid},true),set_config('zyreon.email',${actor.email},true),set_config('zyreon.admin',${actor.admin ? "yes" : "no"},true)`;
          return list(sql, org);
        }
        async function act(
          actor: Actor,
          a: Omit<Action, "org">,
          internal = {},
        ) {
          const rows = await as(actor);
          if (a.leadId)
            rows.push(
              ...(await list(sql, agency)).filter((r) => r.id === a.leadId),
            );
          const writes = transition(rows, actor, { ...a, org }, internal);
          for (const w of writes)
            await (w.revision === 1 ? insert : update)(sql, w);
          return writes[0];
        }
        assert.ok(
          (await list(sql, agency)).some(
            (r) => r.kind === "leads" && r.title.startsWith("Fictional"),
          ),
        );
        await act(system, {
          op: "add",
          kind: "organisations",
          title: "Temporary test",
        });
        const lead = row(agency, "leads", "Fictional buyer", {
          visibility: "admin",
          state: "New",
          data: { email: client.email },
        });
        await insert(sql, lead);
        const proposal = await act(system, {
          op: "add",
          kind: "proposals",
          leadId: lead.id,
          email: client.email,
          title: "Scope",
          body: "Proposed work",
          amount: 10000,
          tax: 500,
        });
        assert.equal((await as(client)).length, 0);
        await act(system, { op: "release", id: proposal.id, revision: 1 });
        await act(client, { op: "accept", id: proposal.id, revision: 2 });
        const invoice = (await as(client)).find((v) => v.kind === "invoices")!;
        assert.equal(invoice.amount, 10500);
        const activate = async () =>
          (await sql`select zyreon.activate_paid(${invoice.id}) as ok`)[0].ok;
        assert.equal(await activate(), false);
        const order = crypto.randomUUID();
        await act(
          system,
          { op: "order", id: invoice.id, revision: 1 },
          { order },
        );
        const p = {
          amount: 10500,
          id: crypto.randomUUID(),
          status: "captured" as const,
          currency: "INR" as const,
          order_id: order,
        };
        await assert.rejects(reconcile(sql, { ...p, amount: 1 }, "wrong"));
        await reconcile(sql, p, order);
        await reconcile(sql, p, order);
        assert.equal(
          (await as(system)).filter((v) => v.kind === "payments").length,
          1,
        );
        assert.equal(
          (await list(sql, agency)).find((r) => r.id === lead.id)?.state,
          "Won",
        );
        const member = {
          uid: crypto.randomUUID(),
          email: "member-" + org + "@example.com",
          admin: false,
        };
        await as(member);
        assert.equal(await activate(), false);
        await as(client);
        assert.equal(await activate(), true);
        assert.equal(await activate(), false);
        const digest = hash(token());
        await act(
          system,
          { op: "invite", state: "member", email: member.email },
          { inviteHash: digest },
        );
        await as(member);
        assert.equal(
          (await sql`select zyreon.claim_invite(${digest}) as claimed`)[0]
            .claimed,
          true,
        );
        await act(client, {
          op: "add",
          kind: "activities",
          title: "Onboarding",
          body: "Example",
        });
        const brand = await act(system, {
          op: "add",
          kind: "brand_profiles",
          title: "Brief",
          body: "Gentle tone",
        });
        await act(system, { op: "release", id: brand.id, revision: 1 });
        await act(client, {
          op: "comment",
          id: brand.id,
          revision: 2,
          body: "Thanks",
        });
        await act(client, { op: "approve", id: brand.id, revision: 2 });
        const post = await act(system, {
          op: "add",
          kind: "content_items",
          title: "Draft",
          body: "Private",
        });
        assert.equal(
          (await as(client)).some((r) => r.id === post.id),
          false,
        );
        assert.equal(
          (
            await as({
              ...client,
              uid: crypto.randomUUID(),
              email: "not-invited@example.com",
            })
          ).length,
          0,
        );
        throw rollback;
      }),
      (e) => e === rollback,
    );
  },
);
import { reserve } from "../src/lib/platform/book";
import { diagnostic } from "../src/lib/platform/diagnostic";
import { throttle } from "../src/lib/platform/server";
test(
  "report booking handles replay and competing leads under hosted policies",
  { skip: process.env.TEST_PREVIEW_DB !== "1" },
  async () => {
    const end = new Error("roll back booking fixtures");
    await assert.rejects(
      transaction(system, async (sql) => {
        const first = hash(token()),
          other = hash(token());
        const input = {
          name: "Test",
          brand: "Fictional QA",
          email: "qa@example.com",
          website: "",
          stage: "Launch",
          timeline: "Soon",
          bottleneck: "Content feels inconsistent or invisible",
          mission: "Art",
          consent: true,
        } as const;
        for (const digest of [first, other])
          for (const r of diagnostic(input, digest)) await insert(sql, r);
        const slot = transition([], system, {
          org: agency,
          op: "slot",
          due: "2098-05-10T12:30",
        })[0];
        await insert(sql, slot);
        const req = new Request("https://example.org/api/assessment", {
          headers: { "x-real-ip": crypto.randomUUID() },
        });
        await throttle(sql, req, 1);
        await assert.rejects(throttle(sql, req, 1));
        assert.equal(await reserve(sql, first, slot.id), slot.due);
        assert.equal(await reserve(sql, first, slot.id), slot.due);
        await assert.rejects(reserve(sql, other, slot.id));
        throw end;
      }),
      (e) => e === end,
    );
  },
);
