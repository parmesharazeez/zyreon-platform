import { test } from "node:test";
import assert from "node:assert/strict";
import { intake, diagnostic } from "../src/lib/platform/diagnostic";
test("consent gates CRM intake and priority comes from constraint", () => {
  const d = {
    name: "Demo",
    email: "demo@example.com",
    brand: "Demo",
    website: "",
    stage: "Launching",
    timeline: "Now",
    mission: "Learn",
    bottleneck: "Content feels inconsistent or invisible",
  };
  assert.equal(intake.safeParse(d).success, false);
  const r = diagnostic(intake.parse({ ...d, consent: true }), "digest");
  assert.equal(r[0].kind, "leads");
  assert.equal(r[4].title, "Creative");
  assert.equal(JSON.parse(r[4].data.scores).Creative, 3);
});
