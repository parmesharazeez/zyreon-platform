import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
test("RLS isolates tenants, billing, staff drafts and membership writes", async () => {
  const db = new PGlite();
  try {
    await db.exec(readFileSync("supabase/migrations/001_platform.sql", "utf8"));
    for (const m of [
      "002_view_permissions",
      "003_scoped_actions",
      "20261223104057_access_and_intake",
    ])
      await db.exec(readFileSync("supabase/migrations/" + m + ".sql", "utf8"));
    const a = crypto.randomUUID(),
      b = crypto.randomUUID();
    await db.exec(`insert into zyreon.records(organisation_id,kind,state,visibility,title,data) values
('${a}','memberships','owner','admin','Owner','{"user":"one"}'),('${a}','memberships','collaborator','admin','Editor','{"user":"two"}'),
('${a}','documents','open','team','A','{}'),('${b}','documents','open','team','B','{}'),
('${a}','invoices','open','owner','Bill','{}'),('${a}','content_items','admin_review','staff','Draft','{}');
set role zyreon_runtime; set zyreon.uid='one';set zyreon.admin='no'`);
    const read = async () =>
      (await db.query("select title from zyreon.records order by title")).rows;
    assert.deepEqual(await read(), [
      { title: "A" },
      { title: "Bill" },
      { title: "Owner" },
    ]);
    assert.equal(
      (
        await db.query(
          "update zyreon.records set title='stolen' where title='B'",
        )
      ).affectedRows,
      0,
    );
    await assert.rejects(
      db.exec(
        `insert into zyreon.records(organisation_id,kind,state,visibility,title,data) values ('${b}','memberships','owner','admin','x','{"user":"one"}')`,
      ),
    );
    await db.exec("set zyreon.uid='two'");
    assert.deepEqual(await read(), [
      { title: "A" },
      { title: "Draft" },
      { title: "Editor" },
    ]);
    await db.exec("set zyreon.uid='unknown'");
    assert.deepEqual(await read(), []);
    await db.exec(`set zyreon.admin='yes'; insert into zyreon.records(organisation_id,kind,state,visibility,title,data,amount) values
    ('${b}','invitations','pending','admin','Invite','{"hash":"test","email":"person@example.com","role":"owner","expires":"2099-01-01"}',null),
    ('${b}','proposals','client_review','buyer','Scope','{"email":"person@example.com","tax":"0"}',500);
    set zyreon.admin='no'; set zyreon.email='wrong@example.com'`);
    const claim = async () =>
      (await db.query("select zyreon.claim_invite('test') as ok")).rows;
    assert.deepEqual(await claim(), [{ ok: false }]);
    await db.exec("set zyreon.email='person@example.com'");
    await db.exec(`update zyreon.records set state='accepted' where kind='proposals';
      insert into zyreon.records(organisation_id,kind,state,visibility,title,data,amount)
      select organisation_id,'invoices','unpaid','buyer','Invoice',jsonb_build_object('email','person@example.com','proposal',id),amount from zyreon.proposals;
      insert into zyreon.records(organisation_id,kind,state,visibility,title,data) values ('${b}','audit_logs','open','admin','accept','{"actor":"unknown"}')`);
    const activate = async () =>
      (
        await db.query(
          "select zyreon.activate_paid(id) as ok from zyreon.invoices where title='Invoice'",
        )
      ).rows;
    assert.deepEqual(await activate(), [{ ok: false }]);
    await db.exec(`set zyreon.admin='yes'; update zyreon.records set state='paid' where title='Invoice';
    insert into zyreon.records(organisation_id,kind,visibility,title,amount,state,data) select organisation_id,'payments','admin','Test payment',amount,'captured',jsonb_build_object('invoice',id) from zyreon.invoices where title='Invoice';
    set zyreon.admin='no';set zyreon.uid='paid-buyer'`);
    assert.deepEqual(await activate(), [{ ok: true }]);
    assert.deepEqual(await activate(), [{ ok: false }]);
    await db.exec("set zyreon.uid='unknown'");
    assert.deepEqual(await claim(), [{ ok: true }]);
    assert.deepEqual(await claim(), [{ ok: false }]);
  } finally {
    await db.close();
  }
});
