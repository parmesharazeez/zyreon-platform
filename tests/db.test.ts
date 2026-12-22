import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
test("RLS isolates tenants, billing, staff drafts and membership writes", async () => {
  const db = new PGlite();
  try {
    await db.exec(readFileSync("supabase/migrations/001_platform.sql", "utf8"));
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
  } finally {
    await db.close();
  }
});
