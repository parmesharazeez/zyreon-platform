import postgres from "postgres";
import { createHash, randomBytes } from "node:crypto";
import { currentUser } from "@clerk/nextjs/server";
import { Actor, Row, check, Fault } from "./model";
export const databaseReady = !!process.env.PLATFORM_DATABASE_URL;
export const clerkReady = !!(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY
);
export const hash = (v: string) => createHash("sha256").update(v).digest("hex");
export const token = () => randomBytes(32).toString("hex");
export async function identity(): Promise<Actor | null> {
  if (!clerkReady) return null;
  const u = await currentUser();
  if (!u || u.primaryEmailAddress?.verification?.status !== "verified")
    return null;
  const email = u.primaryEmailAddress.emailAddress.toLowerCase();
  const admin = process.env.ZYREON_ADMIN_ID
    ? u.id === process.env.ZYREON_ADMIN_ID
    : email === process.env.ZYREON_ADMIN_EMAIL?.trim().toLowerCase();
  return { email, uid: u.id, admin };
}
let db: ReturnType<typeof postgres> | undefined;
export type Tx = postgres.TransactionSql;
export const system = { uid: "system", email: "", admin: true };
export async function transaction<T>(
  actor: Actor,
  fn: (sql: Tx) => Promise<T>,
  digest = "",
): Promise<T> {
  check(databaseReady, "The workspace database is not connected.");
  db ??= postgres(process.env.PLATFORM_DATABASE_URL!, {
    prepare: false,
    max: 3,
    idle_timeout: 10,
    connect_timeout: 8,
    ssl:
      process.env.PLATFORM_LOCAL === "1" && !process.env.VERCEL
        ? false
        : "require",
  });
  return (await db.begin(async (sql) => {
    await sql`set local role zyreon_runtime`;
    await sql`select set_config('zyreon.uid',${actor.uid},true),set_config('zyreon.email',${actor.email},true),set_config('zyreon.admin',${actor.admin ? "yes" : "no"},true),set_config('zyreon.hash',${digest},true)`;
    return fn(sql);
  })) as T;
}
export async function list(sql: Tx, org?: string) {
  const result =
    await sql`select id,organisation_id,kind,state,title,body,due,amount,revision,visibility,created_at,data-'file' as data from zyreon.records where deleted_at is null and kind not in ('oauth_tokens','diagnostic_reports','webhook_events') ${org ? sql`and organisation_id=${org}` : sql``} order by created_at desc`;
  return result.map(
    (r) =>
      ({
        ...r,
        created_at: r.created_at.toISOString(),
        amount: r.amount === null ? null : Number(r.amount),
      }) as Row,
  );
}
export async function insert(sql: Tx, r: Row) {
  await sql`insert into zyreon.records (id,organisation_id,kind,title,state,visibility,body,due,data,amount) values (${r.id},${r.organisation_id},${r.kind},${r.title},${r.state},${r.visibility},${r.body},${r.due},${sql.json(r.data)},${r.amount})`;
}
export async function update(sql: Tx, r: Row) {
  const result =
    await sql`update zyreon.records set title=${r.title},body=${r.body},data=${sql.json(r.data)},state=${r.state},visibility=${r.visibility},amount=${r.amount},due=${r.due},revision=revision+1,updated_at=now() where id=${r.id} and organisation_id=${r.organisation_id} and revision=${r.revision - 1}`;
  check(result.count === 1, "This item changed. Refresh before trying again.");
}
export async function throttle(
  sql: Tx,
  req: Request,
  maximum: number,
  uid = "",
) {
  const subject = hash(
    [
      new URL(req.url).pathname,
      uid ||
        req.headers.get("x-vercel-forwarded-for") ||
        req.headers.get("x-real-ip") ||
        "local",
    ].join("/"),
  );
  const [bucket] =
    await sql`insert into zyreon.request_limits as prior(subject,minute,hits)
 values(${subject},floor(extract(epoch from now())/60),1)
 on conflict(subject) do update set minute=excluded.minute,hits=case when prior.minute=excluded.minute then prior.hits+1 else 1 end returning hits`;
  check(bucket.hits <= maximum, "Please wait a minute and try again.");
}
const limits = new Map<string, { end: number; count: number }>();
export function guard(req: Request, limit = 30, bytes = 900000) {
  const origin = req.headers.get("origin");
  check(
    origin &&
      new URL(origin).host === req.headers.get("host") &&
      req.headers.get("content-type")?.startsWith("application/json"),
    "Invalid request origin.",
  );
  check(
    Number(req.headers.get("content-length")) <= bytes,
    "Request too large.",
  );
  const key =
    (req.headers.get("x-vercel-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "local") + new URL(req.url).pathname;
  const now = Date.now();
  if (limits.size > 3000)
    for (const [k, v] of limits) if (v.end < now) limits.delete(k);
  const v = limits.get(key);
  if (!v || v.end < now) limits.set(key, { end: now + 60000, count: 1 });
  else check(++v.count <= limit, "Please wait a minute and try again.");
}
export function fail(e: unknown) {
  const known = e instanceof Fault;
  if (!known)
    console.error(
      JSON.stringify({
        event: "workspace_error",
        type: e instanceof Error ? e.name : "unknown",
      }),
    );
  return Response.json(
    {
      error: known ? e.message : "Unable to complete this request. Try again.",
    },
    { status: known ? 400 : 500 },
  );
}
