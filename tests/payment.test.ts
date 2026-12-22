import { test } from "node:test";
import { createHmac } from "node:crypto";
import assert from "node:assert/strict";
import { verify } from "../src/lib/platform/payment";
import { context } from "../src/lib/platform/prompts";
import { row } from "../src/lib/platform/model";
test("signature covers raw event, captured status and currency required", () => {
  const raw = JSON.stringify({
    event: "payment.captured",
    payload: {
      payment: {
        entity: {
          id: "p",
          order_id: "o",
          amount: 500,
          currency: "INR",
          status: "captured",
        },
      },
    },
  });
  const sign = (v: string) =>
    createHmac("sha256", "test").update(v).digest("hex");
  assert.equal(verify(raw, sign(raw), "test").amount, 500);
  assert.throws(() => verify(raw + " ", sign(raw), "test"));
  assert.throws(() => verify(raw, "", "test"));
  const usd = raw.replace("INR", "USD");
  assert.throws(() => verify(usd, sign(usd), "test"));
});
test("retrieval excludes other tenants and unreleased drafts", () => {
  const r = [
    row("one", "brand_profiles", "A", { state: "approved" }),
    row("two", "brand_profiles", "B", { state: "approved" }),
    row("one", "content_items", "C"),
  ];
  assert.deepEqual(
    context(r, { org: "one", op: "generate", kind: "content_items" }).map(
      (v) => v.title,
    ),
    ["A"],
  );
});
import { fileLink, validLink } from "../src/lib/platform/files";
test("signed downloads are bound to file and session identity", () => {
  const key = "a".repeat(48);
  const url = new URL(fileLink("doc", "person", key), "https://example.org");
  assert.equal(validLink(url, "doc", "person", key), true);
  assert.equal(validLink(url, "doc", "other", key), false);
  assert.equal(validLink(url, "other", "person", key), false);
  url.searchParams.set("expires", "1");
  assert.equal(validLink(url, "doc", "person", key), false);
});
