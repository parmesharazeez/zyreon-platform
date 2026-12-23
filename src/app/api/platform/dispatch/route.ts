import { z } from "zod";
import { check, row } from "@/lib/platform/model";
import {
  identity,
  list,
  guard,
  hash,
  transaction,
  fail,
  insert,
  throttle,
} from "@/lib/platform/server";
import { envelope } from "@/lib/platform/events";
import { deliver } from "@/lib/platform/delivery";
export async function POST(req: Request) {
  try {
    guard(req, 12, 4000);
    const actor = await identity();
    check(actor?.admin);
    const parsed = z
      .object({
        org: z.uuid(),
        id: z.uuid(),
        revision: z.number().int(),
        channel: z.enum(["email", "webhook"]),
        email: z.union([z.email(), z.literal("")]),
        live: z.boolean(),
      })
      .strict()
      .safeParse(await req.json());
    check(parsed.success);
    const a = parsed.data;
    const status = await transaction(actor, async (sql) => {
      await throttle(sql, req, 12, actor.uid);
      await sql`select pg_advisory_xact_lock(hashtext(${a.org}))`;
      const rows = await list(sql, a.org);
      const target = rows.find(
        (r) => r.id === a.id && r.revision === a.revision,
      );
      check(target, "Refresh before dispatching this version.");
      const id = hash(envelope(target, rows, a.channel, a.email, "").key);
      check(
        !a.live ||
          !rows.some(
            (r) =>
              r.kind === "audit_logs" &&
              r.data.dispatch === id &&
              ["accepted", "uncertain"].includes(r.state),
          ),
        "Already submitted. Check the provider before retrying.",
      );
      const state = await deliver(target, rows, a.channel, a.email, a.live);
      await insert(
        sql,
        row(a.org, "audit_logs", a.channel + " · " + target.title, {
          visibility: "admin",
          state,
          data: { actor: actor.uid, target: a.id, dispatch: id },
        }),
      );
      return state;
    });
    return Response.json({ status });
  } catch (error) {
    return fail(error);
  }
}
