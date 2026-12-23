import { Book } from "@/components/platform/Book";
import {
  transaction,
  hash,
  databaseReady,
  system,
} from "@/lib/platform/server";
import { notFound } from "next/navigation";
export const metadata = {
  robots: { index: false },
  referrer: "no-referrer" as const,
};
export default async function Result({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!databaseReady || !/^\w{64}$/.test(token)) notFound();
  const [report] = await transaction(
    { uid: "anonymous", email: "", admin: false },
    (sql) =>
      sql`select title,body,data from zyreon.diagnostic_reports where data->>'hash'=${hash(token)}`,
    hash(token),
  );
  if (!report)
    return (
      <section className="question report">
        <h1>This link is no longer available.</h1>
        <a href="/diagnostic" className="btn">
          Start again
        </a>
      </section>
    );
  const times = await transaction(
    system,
    (sql) =>
      sql`select id,due,state from zyreon.records where kind='meetings' and visibility='admin' and ((state='available' and case when state='available' then (due||'+05:30')::timestamptz>now() else false end) or (state='booked' and data->>'lead'=${report.data.lead})) order by state desc,due limit 32`,
  );
  return (
    <section className="question report">
      <p className="eyeline">Growth diagnostic · Private for seven days</p>
      <h1>
        Start with <span className="serif-em">{report.title}.</span>
      </h1>
      <p className="lead mt-6">You told us, “{report.data.reason}”.</p>
      <div className="scores">
        {Object.entries(JSON.parse(report.data.scores)).map(
          ([label, value]) => (
            <div className="score" key={label}>
              <div className="score-num">{String(value)}/3</div>
              {label}
            </div>
          ),
        )}
      </div>
      <p className="small muted">
        Priority scores reflect your answers. Your main constraint scores 3, a
        launch or scaling priority scores 2, and other areas score 1.
      </p>
      <h2 className="my-5">Your first move</h2>
      <p>{report.body}</p>
      {report.data.founderNote && (
        <div className="surface-card p-6 mt-6">
          <p className="eyeline">Reviewed by Parmeshar</p>
          <p className="whitespace-pre-wrap">{report.data.founderNote}</p>
        </div>
      )}
      <Book
        token={token}
        reserved={times.find((t) => t.state === "booked")?.due}
        times={times.map((t) => ({ id: t.id, due: t.due }))}
      />
    </section>
  );
}
