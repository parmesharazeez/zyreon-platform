import { z } from "zod";
import { agency, row } from "./model";
export const intake = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(254).toLowerCase(),
  brand: z.string().trim().min(1).max(160),
  website: z.string().max(400),
  stage: z.string().min(1).max(120),
  bottleneck: z.enum([
    "People don’t immediately get what makes us different",
    "Content feels inconsistent or invisible",
    "Attention is not converting into clients",
    "Disconnected tools and scattered follow-up",
  ]),
  mission: z.string().trim().min(1).max(4000),
  timeline: z.string().min(1).max(120),
  consent: z.literal(true),
});
export function diagnostic(input: z.infer<typeof intake>, digest: string) {
  const { consent, ...answers } = input;
  const primary = answers.bottleneck.startsWith("People")
    ? "Brand"
    : answers.bottleneck.startsWith("Content")
      ? "Creative"
      : "Pipeline";
  const tips = {
    Brand:
      "Write a one-sentence promise for one audience. Test it with three prospects and ask them to describe what you do.",
    Creative:
      "Choose one customer question. Answer it in a weekly series and track replies from the people you want to reach.",
    Pipeline:
      "Map the steps from first enquiry to booked call. Assign a follow-up date to every open conversation.",
  };
  const scores = { Brand: 1, Creative: 1, Pipeline: 1 };
  scores[primary] = 3;
  if (answers.stage.startsWith("Launching"))
    scores.Brand = Math.max(scores.Brand, 2);
  if (answers.stage.startsWith("Growing"))
    scores.Pipeline = Math.max(scores.Pipeline, 2);
  const lead = row(agency, "leads", answers.brand, {
    state: "New",
    visibility: "admin",
    data: { ...answers, primary, tip: tips[primary] },
    body: answers.mission,
  });
  return [
    lead,
    row(agency, "diagnostic_responses", answers.brand, {
      data: { ...answers, lead: lead.id },
      visibility: "admin",
    }),
    row(agency, "consents", "Diagnostic and follow-up", {
      state: String(consent),
      data: { lead: lead.id, version: "1" },
      visibility: "admin",
    }),
    row(agency, "notifications", "New diagnostic · " + answers.brand, {
      visibility: "admin",
    }),
    row(agency, "diagnostic_reports", primary, {
      body: tips[primary],
      visibility: "link",
      data: {
        hash: digest,
        lead: lead.id,
        scores: JSON.stringify(scores),
        reason: answers.bottleneck,
        expires: new Date(Date.now() + 7 * 86400000).toISOString(),
      },
    }),
  ];
}
