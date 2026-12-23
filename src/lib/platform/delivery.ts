import { createHmac, timingSafeEqual } from "node:crypto";
import { check, Row } from "./model";
import { envelope, Dispatch } from "./events";
import { hash } from "./server";
export function signature(body: string, stamp: string, secret: string) {
  return createHmac("sha256", secret)
    .update(stamp + "." + body)
    .digest("hex");
}
export function validateEvent(raw: string, headers: Headers, secret: string) {
  const stamp = headers.get("x-zyreon-timestamp") || "";
  const mac = headers.get("x-zyreon-signature") || "";
  check(
    secret.length >= 32 &&
      /^\d{10}$/.test(stamp) &&
      Math.abs(Date.now() / 1000 - Number(stamp)) <= 300 &&
      /^[a-f0-9]{64}$/.test(mac) &&
      timingSafeEqual(
        Buffer.from(mac, "hex"),
        Buffer.from(signature(raw, stamp, secret), "hex"),
      ),
    "Invalid event signature or timestamp.",
  );
}
export function enabled(channel: Dispatch) {
  return (
    process.env.OUTBOUND_ENABLED === "1" &&
    (channel === "email"
      ? !!(
          process.env.RESEND_API_KEY &&
          process.env.MAIL_FROM &&
          process.env.PORTAL_ORIGIN?.startsWith("https://")
        )
      : !!(
          process.env.OUTGOING_WEBHOOK_URL?.startsWith("https://") &&
          (process.env.OUTGOING_WEBHOOK_SECRET || "").length >= 32
        ))
  );
}
export async function deliver(
  item: Row,
  rows: Row[],
  channel: Dispatch,
  email: string,
  live: boolean,
) {
  const msg = envelope(
    item,
    rows,
    channel,
    email,
    process.env.PORTAL_ORIGIN || "",
  );
  const key = hash(msg.key);
  if (!live) return "simulated";
  check(enabled(channel), "Outbound delivery is disabled.");
  const stamp = String(Math.floor(Date.now() / 1000));
  const isMail = channel === "email";
  const url = isMail
    ? "https://api.resend.com/emails"
    : process.env.OUTGOING_WEBHOOK_URL!;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Idempotency-Key": key,
  };
  if (isMail) headers.Authorization = "Bearer " + process.env.RESEND_API_KEY;
  else {
    headers["X-Zyreon-Timestamp"] = stamp;
    headers["X-Zyreon-Signature"] = signature(
      msg.payload,
      stamp,
      process.env.OUTGOING_WEBHOOK_SECRET!,
    );
  }
  const body = isMail
    ? JSON.stringify({
        from: process.env.MAIL_FROM,
        to: [email],
        subject: msg.subject,
        text: msg.payload,
      })
    : msg.payload;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? "accepted" : "failed";
  } catch {
    return "uncertain";
  }
}
