import { verify } from "@/lib/platform/payment";
import { check } from "@/lib/platform/model";
import { system, transaction, fail } from "@/lib/platform/server";
import { reconcile } from "@/lib/platform/reconcile";
export async function POST(req: Request) {
  try {
    const p = verify(
      await req.text(),
      req.headers.get("x-razorpay-signature") || "",
      process.env.RAZORPAY_TEST_WEBHOOK_SECRET || "",
    );
    const event = req.headers.get("x-razorpay-event-id");
    check(event && event.length < 160);
    await transaction(system, (sql) => reconcile(sql, p, event));
    return Response.json({ received: true });
  } catch (e) {
    return fail(e);
  }
}
