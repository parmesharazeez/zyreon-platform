import { agency, row } from "./model";
export const founder = {
  uid: "demo-admin",
  email: "founder@example.com",
  admin: true,
};
export const customer = {
  uid: "demo-owner",
  email: "owner@example.com",
  admin: false,
};
export function seed() {
  const org = crypto.randomUUID(),
    other = crypto.randomUUID();
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  return [
    row(org, "organisations", "Mango Paper Co.", { id: org }),
    row(other, "organisations", "Lake Loom Studio", { id: other }),
    row(org, "memberships", customer.email, {
      visibility: "admin",
      state: "owner",
      data: { user: customer.uid },
    }),
    row(org, "projects", "Project stage", { state: "Create" }),
    row(org, "brand_profiles", "Stationery for slow mornings", {
      state: "approved",
      body: "Audience • People who keep a morning journal.\nVoice • Gentle, concise and specific.\nPillars • Craft, ritual, reflection.\nAvoid • guaranteed, best ever",
    }),
    row(org, "content_items", "What goes on the first page?", {
      state: "client_review",
      body: "An empty notebook can feel like a test. Start with the date, one detail you noticed on your walk, and a question for tomorrow.",
      data: { channel: "LinkedIn" },
    }),
    row(org, "content_items", "A quieter start to the day", {
      state: "admin_review",
      visibility: "staff",
      body: "Before your inbox, a blank page. Write down one thing you want to remember.",
      data: { channel: "Instagram" },
    }),
    row(org, "tasks", "Select cover photographs", { due: tomorrow }),
    row(org, "meetings", "Editorial review", {
      body: "Decided to test a morning journal series. Select cover photographs before the next meeting.",
      due: tomorrow + "T11:00",
    }),
    row(agency, "leads", "Indigo Kite", {
      visibility: "admin",
      state: "New",
      body: "Clarify our offer before launch.",
      data: {
        email: "hello@example.com",
        primary: "Brand",
        bottleneck: "People don’t immediately get what makes us different",
        tip: "Test one promise with three prospects.",
      },
    }),
    row(org, "invoices", "Editorial sprint", {
      state: "unpaid",
      amount: 2500000,
      visibility: "buyer",
      data: { email: customer.email, currency: "INR" },
    }),
  ];
}
