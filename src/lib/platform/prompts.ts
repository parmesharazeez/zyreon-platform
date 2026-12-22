import type { Row } from "./model";
import type { Action } from "./workflow";
export const version = "1.0";
export const prompts = {
  brand_profiles:
    "Summarise positioning, audience, message pillars, proof, voice and prohibited claims.",
  content_items:
    "Draft one channel-specific piece for the requested goal. Use only approved brand material.",
  proposals:
    "Propose scope, deliverables, milestones and exclusions. Omit prices and guarantees.",
  reports:
    "Explain the supplied changes using source dates. End with one next experiment.",
};
export function context(rows: Row[], a: Action) {
  return rows
    .filter(
      (r) =>
        r.organisation_id === a.org &&
        ((r.state === "approved" &&
          ["brand_profiles", "content_items"].includes(r.kind)) ||
          (a.kind === "reports" && r.kind === "metrics") ||
          (a.kind === "brand_profiles" && r.kind === "activities")),
    )
    .slice(0, 8)
    .map((r) => ({
      id: r.id,
      title: r.title,
      text: r.body.slice(0, 1600),
      source: r.data.source,
      date: r.due,
    }));
}
export function mockDraft(a: Action, rows: Row[]) {
  const intro =
    a.kind === "proposals"
      ? "Scope for " +
        a.title +
        "\nListen to the team, agree on positioning, then review one pilot. Confirm timing and exclusions before sharing."
      : a.kind === "brand_profiles"
        ? "Positioning and voice · " + a.title
        : a.kind === "reports"
          ? "Monthly review · " + a.title
          : a.channel + " · " + a.title;
  return [
    intro,
    a.body,
    ...context(rows, a).map((r) => r.text),
    a.kind === "reports"
      ? "Next experiment: agree one measurable goal for next month."
      : "[Confirm evidence before sharing.]",
  ]
    .filter(Boolean)
    .join("\n\n");
}
