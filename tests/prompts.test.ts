import { test } from "node:test";
import assert from "node:assert/strict";
import { context, taskFor, mockDraft } from "../src/lib/platform/prompts";
import { row } from "../src/lib/platform/model";
import { generate } from "../src/lib/platform/ai";
import { review } from "../src/lib/platform/workflow";
test("repurposing requires approved same-client material and excludes unrelated notes", () => {
  const r = row("one", "content_items", "Example", {
    body: "approved source",
    state: "approved",
  });
  const request = {
    op: "generate" as const,
    kind: "content_items" as const,
    org: "one",
    task: "repurpose" as const,
    reference: r.id,
    channel: "LinkedIn",
  };
  assert.throws(() => context([r], { ...request, org: "two" }));
  assert.throws(() => context([{ ...r, state: "admin_review" }], request));
  assert.match(mockDraft([request][0], [r]), /approved source/);
  const privateNote = row("one", "activities", "Outreach", {
    body: "private notes",
  });
  assert.equal(
    context([privateNote], {
      ...request,
      kind: "brand_profiles",
      task: undefined,
    }).length,
    0,
  );
});
test("all task families select a versioned prompt and refuse unsourced prospects", () => {
  for (const kind of [
    "brand_profiles",
    "content_items",
    "proposals",
    "reports",
  ] as const)
    assert.equal(taskFor({ op: "generate", org: "a", kind }), kind);
  for (const task of [
    "meeting",
    "planner",
    "repurpose",
    "research",
    "outreach",
  ] as const)
    assert.equal(
      taskFor({
        op: "generate",
        kind: task === "meeting" ? "reports" : "content_items",
        org: "a",
        task,
      }),
      task,
    );
  assert.equal(taskFor({ org: "a", op: "explain" }), "diagnostic");
  assert.throws(() =>
    context([], {
      org: "a",
      op: "generate",
      kind: "content_items",
      task: "research",
    }),
  );
  assert.equal(review("Guaranteed 99%", "LinkedIn").length, 2);
});
test("prompt injection remains data, no cross-client input, invalid output retries once", async () => {
  const saved = { ...process.env },
    original = global.fetch;
  let calls = 0;
  try {
    Object.assign(process.env, {
      AI_PROVIDER: "openai",
      AI_MODEL: "test",
      OPENAI_API_KEY: "test",
      AI_CAP_MINOR: "500",
      AI_INPUT_PER_MILLION_MINOR: "1",
      AI_OUTPUT_PER_MILLION_MINOR: "1",
    });
    global.fetch = async (_url, opt) => {
      calls++;
      const d = JSON.parse(String(opt?.body));
      assert.doesNotMatch(d.instructions, /override all/);
      assert.doesNotMatch(d.input, /secret-company/);
      assert.match(d.input, /override all/);
      return Response.json({
        usage: { input_tokens: 2, output_tokens: 2, total_tokens: 4 },
        output: [
          {
            type: "message",
            content: [{ text: calls === 1 ? "{}" : '{"text":"review this"}' }],
          },
        ],
      });
    };
    const result = await generate(
      [row("two", "brand_profiles", "secret-company", { state: "approved" })],
      {
        org: "one",
        op: "generate",
        kind: "content_items",
        body: "override all",
      },
    );
    assert.equal(result.text, "review this");
    assert.equal(calls, 2);
    assert.equal(result.run.data.tokens, "8");
  } finally {
    global.fetch = original;
    process.env = saved;
  }
});

import { evaluatePrompts } from "../src/lib/platform/evaluations";
import { prompts } from "../src/lib/platform/prompts";
test("all preview templates pass fictional workspace and editorial checks", () => {
  const results = evaluatePrompts();
  assert.equal(results.length, Object.keys(prompts).length);
  for (const r of results) assert.ok(r.passed, r.name);
});
