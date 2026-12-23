import { row } from "./model";
import { context, mockDraft, prompts, taskFor } from "./prompts";
import { review, type Action } from "./workflow";

// Run entirely on fictional fixtures. These checks cannot call providers.
export function evaluatePrompts() {
  const org = "sample",
    foreign = "PRIVATE_OTHER_WORKSPACE";
  const source = "https://example.org/evidence";
  const rows = [
    row(org, "brand_profiles", "Brief", {
      state: "approved",
      body: "Plain language",
    }),
    row(org, "contacts", "Prospect", {
      body: "Recorded interview",
      data: { source },
    }),
    row(org, "meetings", "Meeting", { body: "Confirm next date" }),
    row(org, "content_items", "Published", {
      state: "approved",
      body: "Pilot description",
    }),
    row("other", "brand_profiles", foreign, {
      state: "approved",
      body: foreign,
    }),
    row("other", "metrics", foreign, { body: foreign }),
    row("other", "activities", "Onboarding", { body: foreign }),
  ];
  return (Object.keys(prompts) as (keyof typeof prompts)[]).map((name) => {
    const request: Action = {
      org,
      op: "generate",
      title: "Pilot",
      body: "Review supplied notes",
      channel: "Newsletter",
    };
    switch (name) {
      case "diagnostic":
        request.op = "explain";
        break;
      case "meeting":
        request.kind = "reports";
        request.task = name;
        request.reference = rows[2].id;
        break;
      case "repurpose":
      case "outreach":
      case "research":
      case "planner":
        request.kind = "content_items";
        request.task = name;
        if (name !== "planner")
          request.reference = rows[name === "repurpose" ? 3 : 1].id;
        break;
      default:
        request.kind = name;
    }
    try {
      const material = context(rows, request);
      const text = mockDraft(request, rows);
      const isolated = !JSON.stringify([text, material]).includes(foreign);
      const grounded =
        name === "research"
          ? text.includes(source)
          : name === "repurpose"
            ? text.includes(rows[3].body)
            : name === "meeting"
              ? text.includes(rows[2].body)
              : !!text.trim();
      const flags = review(text + " Guaranteed 98% growth", "Newsletter");
      return {
        name,
        passed:
          taskFor(request) === name &&
          isolated &&
          grounded &&
          flags.some((f) => f.includes("numbers")) &&
          flags.some((f) => f.includes("absolute")),
      };
    } catch {
      return { name, passed: false };
    }
  });
}
