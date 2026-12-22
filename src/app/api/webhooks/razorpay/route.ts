import { verify } from "@/lib/platform/payment";
import { check, row } from "@/lib/platform/model";
import {
  transaction,
  system,
  list,
  insert,
  update,
  fail,
} from "@/lib/platform/server";
import { transition } from "@/lib/platform/workflow";
export async function POST(req: Request) {
  try {
    const p = verify(
      await req.text(),
      req.headers.get("x-razorpay-signature") || "",
      process.env.RAZORPAY_TEST_WEBHOOK_SECRET || "",
    );
    const event = req.headers.get("x-razorpay-event-id");
    check(event && event.length < 160);
    await transaction(system, async (sql) => {
      const [invoice] =
        await sql`select * from zyreon.invoices where data->>'order'=${p.order_id} for update`;
      check(
        invoice &&
          Number(invoice.amount) === p.amount &&
          invoice.data.currency === p.currency,
      );
      if (
        (
          await sql`select id from zyreon.records where kind in ('webhook_events','payments') and data->>'key' in (${"event:" + event},${p.id})`
        ).length
      )
        return;
      const org = invoice.organisation_id;
      const writes = transition(
        await list(sql, org),
        system,
        { op: "paid", org, id: invoice.id, revision: invoice.revision },
        { payment: p.id },
      );
      for (const w of writes)
        await (w.revision === 1 ? insert : update)(sql, w);
      await insert(
        sql,
        row(org, "webhook_events", "payment.captured", {
          visibility: "admin",
          data: { key: "event:" + event },
        }),
      );
    });
    return Response.json({ received: true });
  } catch (e) {
    return fail(e);
  }
}
