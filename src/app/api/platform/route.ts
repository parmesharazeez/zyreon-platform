import { z } from "zod";
import { action, transition } from "@/lib/platform/workflow";
import { agency, check, roleFor } from "@/lib/platform/model";
import {
  transaction,
  identity,
  list,
  guard,
  throttle,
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
    if (body?.op === "activate") {
      const invoice = z.uuid().safeParse(body.id);
      check(invoice.success);
      await transaction(actor, async (sql) => {
        const [r] =
          await sql`select zyreon.activate_paid(${invoice.data}) as claimed`;
        check(
          r.claimed,
          "This invoice cannot activate a workspace. Please request an invitation.",
        );
      });
      return Response.json({ ok: true });
    }
    if (body?.op === "redeem") {
      const key = z
        .string()
        .regex(/^[a-f0-9]{64}$/)
        .parse(body.token);
      await transaction(actor, async (sql) => {
        const [result] =
          await sql`select zyreon.claim_invite(${hash(key)}) as claimed`;
        check(
          result.claimed,
          "Invitation expired, already used or issued to a different email.",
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
      await throttle(sql, req, 60, actor.uid);
      const rows = await list(sql, a.org);
      check(actor.admin || rows.length);
      if (a.kind === "organisations") check(actor.admin);
      else if (a.org !== agency && actor.admin)
        check(
          rows.some((r) => r.kind === "organisations"),
          "Choose an organisation first.",
        );
      if (a.kind === "proposals" && a.leadId) {
        check(actor.admin);
        const leads = await list(sql, agency);
        rows.push(
          ...leads.filter((v) => v.kind === "leads" && v.id === a.leadId),
        );
      }
      const key = a.op === "invite" ? token() : undefined;
      const opts: {
        inviteHash?: string;
        generated?: string;
        mock?: boolean;
        order?: string;
      } = { inviteHash: key && hash(key) };
      if (a.op === "order") {
        const invoice = rows.find((r) => r.id === a.id);
        check(actor.admin && invoice && a.revision === invoice.revision);
        opts.order = await order(invoice);
      }
      if (a.op === "explain") {
        const lead = rows.find((r) => r.id === a.id && r.kind === "leads");
        check(actor.admin && lead && lead.data.bottleneck);
        a.title = lead.data.primary || lead.data.bottleneck;
        a.body = [lead.data.tip, lead.data.bottleneck, lead.data.stage]
          .filter(Boolean)
          .join(" ");
        a.channel = undefined;
      }
      if (a.op === "generate" || a.op === "explain") {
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
        opts.mock = generated.run.data.model === "Mock";
      }
      const writes = transition(rows, actor, a, opts);
      if (a.op === "release_explanation") {
        check(actor.admin && a.id && a.body);
        const updated =
          await sql`update zyreon.records set data=jsonb_set(data,'{founderNote}',to_jsonb(${a.body}::text)),revision=revision+1,updated_at=now() where kind='diagnostic_reports' and data->>'lead'=${a.id} and (data->>'expires')::timestamptz>now() and deleted_at is null`;
        check(
          updated.count === 1,
          "The private report is unavailable or expired.",
        );
      }
      // All effects run under the original actor’s row policies.
      if (!actor.admin) {
        const role = roleFor(rows, actor, a.org);
        check(role !== "buyer" || a.op === "accept");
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
