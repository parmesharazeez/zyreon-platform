import EmailLink from "@/components/ui/EmailLink";
import { enabled } from "@/lib/platform/delivery";
import {
  identity,
  clerkReady,
  transaction,
  list,
  databaseReady,
} from "@/lib/platform/server";
import { fileLink } from "@/lib/platform/files";
import { redirect } from "next/navigation";
import { Access, Exit } from "./Access";
import Workspace from "./Workspace";
export default async function Portal({ admin = false }: { admin?: boolean }) {
  const actor = await identity();
  if (!actor) return <Access configured={clerkReady} />;
  if (admin && !actor.admin) return <Access signed denied />;
  if (actor.admin && !admin) redirect("/admin");
  if (!databaseReady)
    return (
      <section className="wrap band">
        <h1>Setup in progress.</h1>
        <p>The database is not connected.</p>
        <Exit />
      </section>
    );
  const rows = await transaction(actor, (sql) => list(sql));
  for (const item of rows)
    if (item.kind === "documents" && process.env.FILE_SIGNING_SECRET)
      item.data.file = fileLink(
        item.id,
        actor.uid,
        process.env.FILE_SIGNING_SECRET,
      );
  if (!admin && !rows.length)
    return (
      <section className="wrap band">
        <p className="label">Signed in · {actor.email}</p>
        <h1>Waiting for an invitation.</h1>
        <p className="lead mt-6">
          Open the private link from your project lead with this account.
          Contact{" "}
          <EmailLink className="underline" subject="New invitation request" />{" "}
          if you need a new one.
        </p>
        <Exit />
      </section>
    );
  return (
    <Workspace
      accountAction={<Exit />}
      actor={actor}
      initial={rows}
      live={actor.admin ? (["email", "webhook"] as const).filter(enabled) : []}
      base={process.env.PORTAL_ORIGIN || ""}
      ai={
        !!(
          (process.env.AI_PROVIDER === "compatible"
            ? process.env.AI_PROVIDER_KEY
            : process.env.OPENAI_API_KEY) &&
          process.env.AI_MODEL &&
          Number(process.env.AI_CAP_MINOR) > 0
        )
      }
      razorpay={
        process.env.RAZORPAY_TEST_KEY_ID?.startsWith("rzp_test_")
          ? process.env.RAZORPAY_TEST_KEY_ID
          : undefined
      }
    />
  );
}
