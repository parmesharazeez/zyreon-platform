import { agency, check, row } from "./model";
import { Tx, insert } from "./server";
export async function reserve(sql: Tx, digest: string, id: string) {
  const [report] =
    await sql`select data->>'lead' as lead from zyreon.records where kind='diagnostic_reports' and data->>'hash'=${digest} and (data->>'expires')::timestamptz>now() and deleted_at is null for update`;
  check(report, "This diagnostic link has expired.");
  const [lead] =
    await sql`select title,data from zyreon.records where id=${report.lead} and kind='leads' and organisation_id=${agency} and deleted_at is null for update`;
  check(lead);
  const [booked] =
    await sql`select due from zyreon.records where kind='meetings' and state='booked' and data->>'lead'=${report.lead}`;
  if (booked) return booked.due;
  const [meeting] =
    await sql`update zyreon.records set state='booked',title=${"Diagnostic · " + lead.title},data=${sql.json({ lead: report.lead, email: lead.data.email })},revision=revision+1,updated_at=now() where id=${id} and kind='meetings' and state='available' and organisation_id=${agency} and visibility='admin' and (due||'+05:30')::timestamptz>now() returning due`;
  check(
    meeting,
    "This time has already been taken. Refresh to see the available times.",
  );
  await sql`update zyreon.records set state=case when state='New' then 'Discovery' else state end,due=${meeting.due},revision=revision+1,updated_at=now() where id=${report.lead}`;
  await insert(
    sql,
    row(agency, "notifications", "Diagnostic booked · " + lead.title, {
      visibility: "admin",
      due: meeting.due,
    }),
  );
  return meeting.due;
}
