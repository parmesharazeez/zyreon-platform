import {
  transaction,
  system,
  list,
  insert,
  update,
  fail,
} from "@/lib/platform/server";
import { transition } from "@/lib/platform/workflow";
import { Fault } from "@/lib/platform/model";
export async function GET(req: Request) {
  if (
    !process.env.CRON_SECRET ||
    req.headers.get("authorization") !== "Bearer " + process.env.CRON_SECRET
  )
    return Response.json({ error: "Access denied." }, { status: 401 });
  try {
    const due = await transaction(
      system,
      (sql) =>
        sql`select id,organisation_id from zyreon.records where kind='jobs' and state='queued' and due::timestamptz<=now() order by due limit 25`,
    );
    let published = 0,
      failed = 0;
    for (const item of due) {
      await transaction(system, async (sql) => {
        const org = item.organisation_id;
        await sql`select pg_advisory_xact_lock(hashtext(${org}))`;
        const rows = await list(sql, org);
        const job = rows.find((r) => r.id === item.id && r.state === "queued");
        if (!job) return;
        try {
          const writes = transition(rows, system, {
            op: "run",
            id: job.id,
            org,
            revision: job.revision,
          });
          for (const w of writes)
            await (w.revision === 1 ? insert : update)(sql, w);
          published++;
        } catch (e) {
          if (!(e instanceof Fault)) throw e;
          const retries = Number(job.data.retries || 0) + 1;
          await update(sql, {
            ...job,
            revision: job.revision + 1,
            state: retries >= 3 ? "failed" : "queued",
            data: { ...job.data, retries: String(retries) },
            body: e.message,
          });
          failed++;
        }
      });
    }
    return Response.json({ mock: true, published, failed });
  } catch (e) {
    return fail(e);
  }
}
