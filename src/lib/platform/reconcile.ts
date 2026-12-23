import type { Tx } from "./server";
import { check, row, agency } from "./model";
import { list, system, update, insert } from "./server";
import { transition } from "./workflow";
import type { verify } from "./payment";
export async function reconcile(
  sql: Tx,
  p: ReturnType<typeof verify>,
  event: string,
) {
  const [invoice] =
    await sql`select * from zyreon.records where kind='invoices' and data->>'order'=${p.order_id} for update`;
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
  const rows = await list(sql, org);
  const deal = rows.find(
    (v) => v.kind === "deals" && v.data.proposal === invoice.data.proposal,
  );
  if (deal)
    rows.push(
      ...(await list(sql, agency)).filter(
        (v) => v.kind === "leads" && v.id === deal.data.lead,
      ),
    );
  const writes = transition(
    rows,
    system,
    { op: "paid", org, id: invoice.id, revision: invoice.revision },
    { payment: p.id },
  );
  for (const w of writes) await (w.revision === 1 ? insert : update)(sql, w);
  await insert(
    sql,
    row(org, "webhook_events", "payment.captured", {
      visibility: "admin",
      data: { key: "event:" + event },
    }),
  );
}
