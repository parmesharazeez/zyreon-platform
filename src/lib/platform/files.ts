import { createHmac, timingSafeEqual } from "node:crypto";
function sign(id: string, actor: string, expires: number, key: string) {
  return createHmac("sha256", key)
    .update(JSON.stringify([id, actor, expires]))
    .digest();
}
export function fileLink(id: string, uid: string, key: string) {
  const expires = Date.now() + 15 * 60000;
  const signature = sign(id, uid, expires, key).toString("hex");
  return (
    "/api/platform/files/" +
    id +
    "?expires=" +
    expires +
    "&signature=" +
    signature
  );
}
export function validLink(url: URL, id: string, uid: string, key: string) {
  const exp = Number(url.searchParams.get("expires")),
    sig = url.searchParams.get("signature") || "";
  return (
    key.length >= 32 &&
    exp > Date.now() &&
    /^[0-9a-f]{64}$/.test(sig) &&
    timingSafeEqual(sign(id, uid, exp, key), Buffer.from(sig, "hex"))
  );
}
