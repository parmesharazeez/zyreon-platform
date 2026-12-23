import { z } from "zod";
import { validateEvent } from "@/lib/platform/delivery";
import { check, row, agency } from "@/lib/platform/model";
import { intake, diagnostic } from "@/lib/platform/diagnostic";
import {
  transaction,
  system,
  fail,
  insert,
  token,
  hash,
} from "@/lib/platform/server";
export async function POST(req: Request) {
  try {
    const raw = await req.text();
    check(raw.length <= 16000);
    validateEvent(raw, req.headers, process.env.INCOMING_LEAD_SECRET || "");
    const input = z
      .object({ id: z.uuid(), answers: intake })
      .strict()
      .safeParse(JSON.parse(raw));
    check(
      input.success,
      "Invalid event. Include a unique ID and consented diagnostic answers.",
    );
    const key = "lead:" + input.data.id;
    const result = await transaction(system, async (sql) => {
      await sql`select pg_advisory_xact_lock(hashtext(${key}))`;
      if (
        (
          await sql`select id from zyreon.records where kind='webhook_events' and data->>'key'=${key}`
        ).length
      )
        return "duplicate";
      const rows = diagnostic(input.data.answers, hash(token()));
      for (const r of rows.filter((r) => r.kind !== "diagnostic_reports"))
        await insert(sql, r);
      await insert(
        sql,
        row(agency, "webhook_events", "Lead intake", {
          visibility: "admin",
          data: { key, lead: rows[0].id },
        }),
      );
      return "created";
    });
    return Response.json({ status: result });
  } catch (e) {
    return fail(e);
  }
}
