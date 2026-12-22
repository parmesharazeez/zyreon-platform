import { z } from "zod";
import { action, transition } from "@/lib/platform/workflow";
import { agency, check, roleFor, row } from "@/lib/platform/model";
import {
  transaction,
  identity,
  list,
  guard,
  insert,
  update,
  fail,
  hash,
  token,
} from "@/lib/platform/server";
import { generate } from "@/lib/platform/ai";
import { order } from "@/lib/platform/payment";
export async function POST(req: Request) {
  try {
    guard(req, 60);
    const actor = await identity();
    check(actor, "Sign in with a verified email.");
    const body = await req.json();
    if (body?.op === "redeem") {
      const key = z
        .string()
        .regex(/^[a-f0-9]{64}$/)
        .parse(body.token);
      await transaction(actor, async (sql) => {
        await sql`select set_config('zyreon.admin','yes',true)`;
        const [invite] =
          await sql`select * from zyreon.invitations where data->>'hash'=${hash(key)} and state='pending' for update`;
        check(
          invite &&
            invite.data.email === actor.email &&
            Date.parse(invite.data.expires) > Date.now(),
          "Invitation expired, used or issued to a different email.",
        );
        const org = invite.organisation_id;
        check(
          !(
            await sql`select id from zyreon.memberships where organisation_id=${org} and data->>'user'=${actor.uid}`
          ).length,
          "Already a member.",
        );
        await insert(
          sql,
          row(org, "memberships", actor.email, {
            visibility: "admin",
            state: invite.data.role,
            data: { user: actor.uid },
          }),
        );
        await sql`update zyreon.records set state='used',revision=revision+1 where id=${invite.id}`;
        await insert(
          sql,
          row(org, "audit_logs", "Invitation redeemed", {
            visibility: "admin",
            data: { actor: actor.uid },
          }),
        );
      });
      return Response.json({ ok: true });
    }
    const parsed = action.safeParse(body);
    check(
      parsed.success,
      "Check field lengths, dates, amounts and email addresses.",
    );
    const a = parsed.data;
    const result = await transaction(actor, async (sql) => {
      await sql`select pg_advisory_xact_lock(hashtext(${a.org}))`;
      const rows = await list(sql, a.org);
      check(actor.admin || rows.length);
      if (a.kind === "organisations") check(actor.admin);
      else if (a.org !== agency && actor.admin)
        check(
          rows.some((r) => r.kind === "organisations"),
          "Choose an organisation first.",
        );
      const key = a.op === "invite" ? token() : undefined;
      const opts: { inviteHash?: string; generated?: string; order?: string } =
        { inviteHash: key && hash(key) };
      if (a.op === "order") {
        const invoice = rows.find((r) => r.id === a.id);
        check(actor.admin && invoice && a.revision === invoice.revision);
        opts.order = await order(invoice);
      }
      if (a.op === "generate") {
        check(actor.admin);
        transition(rows, actor, a, { generated: "validation" });
        const generated = await generate(rows, a);
        await insert(sql, generated.run);
        if (!generated.text)
          return {
            error:
              "The AI provider failed twice. Write manually or retry later.",
          };
        opts.generated = generated.text;
      }
      const writes = transition(rows, actor, a, opts);
      // Only server-computed effects may cross visibility boundaries (e.g. a buyer accepts and creates an invoice).
      if (!actor.admin) {
        const role = roleFor(rows, actor, a.org);
        check(role !== "buyer" || a.op === "accept");
        await sql`select set_config('zyreon.admin','yes',true)`;
      }
      for (const w of writes)
        await (w.revision === 1 ? insert : update)(sql, w);
      return { invite: key ? "/invite/" + key : undefined, ok: true };
    });
    return Response.json(result, { status: "error" in result ? 502 : 200 });
  } catch (e) {
    return fail(e);
  }
}
