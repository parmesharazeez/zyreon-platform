import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { check, Row } from "./model";
export function verify(raw: string, sig: string, key: string) {
  const expected = createHmac("sha256", key).update(raw).digest();
  check(
    key &&
      /^[0-9a-f]{64}$/.test(sig) &&
      timingSafeEqual(expected, Buffer.from(sig, "hex")),
    "Invalid signature.",
  );
  const event = z
    .object({
      event: z.literal("payment.captured"),
      payload: z.object({
        payment: z.object({
          entity: z.object({
            id: z.string().min(1),
            order_id: z.string().min(1),
            amount: z.number().int().positive(),
            currency: z.literal("INR"),
            status: z.literal("captured"),
          }),
        }),
      }),
    })
    .parse(JSON.parse(raw));
  return event.payload.payment.entity;
}
export async function order(invoice: Row) {
  const id = process.env.RAZORPAY_TEST_KEY_ID,
    secret = process.env.RAZORPAY_TEST_SECRET;
  check(
    id?.startsWith("rzp_test_") &&
      secret &&
      process.env.RAZORPAY_TEST_WEBHOOK_SECRET,
    "Razorpay test keys are not configured.",
  );
  check(
    invoice.kind === "invoices" &&
      invoice.state === "unpaid" &&
      !invoice.data.order,
  );
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(id + ":" + secret).toString("base64"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: invoice.amount,
      currency: "INR",
      receipt: invoice.id,
    }),
  });
  check(res.ok, "Test order failed.");
  return z
    .object({ id: z.string().startsWith("order_") })
    .parse(await res.json()).id;
}
