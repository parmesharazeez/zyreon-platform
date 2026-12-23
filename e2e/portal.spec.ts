import { checkDraft, interceptGmail, support } from "./email";
import { test, expect } from "@playwright/test";
test("founder releases a draft, client comments, approves and simulates payment", async ({
  page,
}) => {
  await page.goto("/demo");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).first().click();
  await click("Review queue");
  await click("Share for approval");
  await click("View as client");
  await click("Approvals");
  const article = page
    .locator("article")
    .filter({ hasText: "A quieter start" });
  await article.locator("textarea").fill("Ready for review");
  await article.getByText("Add comment").click();
  await expect(article.getByText("Ready for review")).toBeVisible();
  await article.getByText("Approve version").click();
  await click("Studio");
  await expect(article.getByText("approved", { exact: true })).toBeVisible();
  await page.locator("nav summary").filter({ hasText: "Account" }).click();
  await click("Billing");
  await click("Simulate payment");
  await expect(page.getByText("paid", { exact: true })).toBeVisible();
  await click("View as founder");
  await click("Studio");
  await article.locator("input[type=datetime-local]").fill("2025-01-01T12:00");
  await article.getByText("Schedule mock post").click();
  await page.locator("nav summary").filter({ hasText: "Operations" }).click();
  await click("Jobs");
  await click("Run due mock post");
  await expect(page.getByText("done", { exact: true })).toBeVisible();
});
test("anonymous admin is gated and sign-in opens", async ({ page }) => {
  await page.goto("/admin");
  await expect(
    page.getByText("Founder workspace", { exact: true }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.locator(".cl-modalContent")).toBeVisible({
    timeout: 15000,
  });
});
test("diagnostic persists and returns a private report", async ({
  page,
  baseURL,
}) => {
  test.skip(
    !baseURL?.includes("localhost") || process.env.TEST_INTAKE !== "1",
    "Run on local preview database only",
  );
  await page.goto("/diagnostic");
  const next = () => page.getByRole("button", { name: "Continue" }).click();
  await page.locator("label.choice").nth(1).click();
  await page.locator("#f-stage").selectOption({ index: 1 });
  await next();
  await page.locator("#f-brand").fill("Fictional QA studio");
  await page.locator("#f-mission").fill("Help artists show their work.");
  await page.locator("#f-timeline").selectOption({ index: 1 });
  await next();
  await page.locator("#f-name").fill("Fictional QA");
  await page.locator("#f-email").fill("demo@example.com");
  await page.getByRole("checkbox").check();
  await page.getByText("See my diagnostic").click();
  await expect(page.locator("h1")).toContainText("Creative", {
    timeout: 18000,
  });
  const requestCall = page.getByRole("link", {
    name: "Request a review call by email",
  });
  if (await requestCall.isVisible()) {
    await interceptGmail(page.context());
    await checkDraft(page, requestCall, support, "Diagnostic review call");
  } else {
    await expect(page.locator(".report form")).toBeVisible();
  }
});
test("founder books availability, checks the outbox and drafts a monthly plan", async ({
  page,
}) => {
  await page.goto("/demo");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).first().click();
  await click("Calls");
  await page.locator("input[type=datetime-local]").fill("2099-01-01T14:30");
  await click("Offer this time");
  await expect(page.getByText("2099-01-01 14:30 IST")).toBeVisible();
  await click("Withdraw time");
  await expect(page.getByText("2099-01-01 14:30 IST")).toHaveCount(0);
  await page.locator("nav summary").filter({ hasText: "Operations" }).click();
  await click("Outbox");
  await click("Simulate delivery");
  await expect(page.getByText(/Nothing left this demo/)).toBeVisible();
  await click("Studio");
  await page.getByText("Plan, research or repurpose").click();
  const form = page.locator("form").filter({ hasText: "Draft type" });
  await form.locator('[name="title"]').fill("May launch");
  await form.locator("textarea").fill("Encourage morning journaling");
  await form.getByText("Generate mock draft").click();
  await click("Review queue");
  await expect(page.getByText("May launch", { exact: true })).toBeVisible();
  await click("View as client");
  await click("Studio");
  await expect(page.getByText("May launch", { exact: true })).toHaveCount(0);
});
test("mobile navigation, privacy request and founder resolution", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 810 });
  await page.goto("/demo");
  await page.getByText("View as client").click();
  const nav = page.getByLabel("Workspace section");
  await nav.selectOption({ label: "Privacy" });
  await page.locator("textarea").fill("Correct the founder spelling.");
  await page.getByText("Submit for manual review").click();
  await page.getByText("View as founder").click();
  await nav.selectOption({ label: "Privacy" });
  await expect(page.getByText("Correct the founder spelling.")).toBeVisible();
  page.on("dialog", (dialog) => dialog.accept("Reviewed in demo"));
  await page.getByText("Record resolution").click();
  await expect(page.getByText("Reviewed in demo")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
test("CRM to proposal, buyer acceptance, activation and onboarding", async ({
  page,
}) => {
  await page.goto("/demo");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).first().click();
  await click("CRM");
  await page.getByText("View details").first().click();
  await click("Prepare proposal");
  await page.getByText("+ Create organisation").click();
  await click("Save");
  await page.getByText("+ Create draft").click();
  const form = page.locator("form").filter({ hasText: "Fee · INR" });
  await form
    .locator("[name=body]")
    .fill("Review the positioning and deliver a brand brief.");
  await form.locator("[name=amount]").fill("3500");
  await click("Save for review");
  await click("Share for approval");
  await click("View as buyer · hello@example.com");
  await click("Accept proposal");
  await click("Simulate payment");
  await click("Activate workspace");
  for (let i = 0; i < 5; i++) {
    await page.locator("textarea").fill("Fictional answer " + (i + 1));
    await click(i === 4 ? "Submit answers" : "Continue");
  }
  await expect(page.getByText(/Fictional answer 4/)).toBeVisible();
  await click("View as founder");
  await click("CRM");
  await expect(
    page.getByRole("cell", { name: "Won", exact: true }),
  ).toBeVisible();
});

test("founder reviews template checks and follows up on an enquiry", async ({
  page,
}) => {
  await page.goto("/demo");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).first().click();
  await page.locator("nav summary").filter({ hasText: "Operations" }).click();
  await click("Templates");
  await click("Run template checks");
  await expect(page.getByText("10 of 10 passed")).toBeVisible();
  await click("CRM");
  await page.getByText("View details").first().click();
  await page.getByLabel("Next follow-up").fill("2020-01-02");
  await click("Save follow-up");
  await click("Today");
  await page.getByRole("button", { name: /Follow-ups/ }).click();
  await expect(
    page.getByRole("button", { name: /Indigo Kite.*2020-01-02/ }),
  ).toBeVisible();
});

test("a visitor can explore the site, resume the diagnostic and correct an answer", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByText("Services")
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "How we can",
  );
  await page.getByText("See an example").first().click();
  await expect(page).toHaveURL(/case-studies#brand/);
  await page.getByRole("link", { name: "Start my diagnostic" }).click();
  await page.getByText("We struggle to publish consistently").click();
  await page.locator("#f-stage").selectOption({ index: 2 });
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Continue");
  await page.locator("#f-brand").fill("Test studio");
  await page.reload();
  await expect(page.locator("#f-brand")).toHaveValue("Test studio");
  await click("Back");
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
  await page.getByRole("radio").first().check();
  await click("Continue");
  await page.locator("#f-mission").fill("We help writers.");
  await page.locator("#f-timeline").selectOption({ index: 2 });
  await click("Continue");
  await expect(page.locator("#f-email")).toBeVisible();
  await page.locator("#f-name").fill("Fictional");
  await page.locator("#f-email").fill("visitor@example.com");
  await click("See my diagnostic");
  await expect(page.getByRole("checkbox")).not.toBeChecked();
  await expect(page.locator("h1")).toContainText("reach you");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
test("the inbox opens the relevant request and section search works", async ({
  page,
}) => {
  await page.goto("/demo");
  await page.getByRole("button", { name: /Indigo Kite.*View enquiry/ }).click();
  await expect(
    page.getByRole("button", { name: "Prepare proposal" }),
  ).toBeVisible();
  await page.getByLabel("Find a section").fill("templates");
  await page.getByLabel("Find a section").press("Enter");
  await expect(page.locator("h1")).toHaveText("Templates");
  await page.getByRole("button", { name: "View as client" }).click();
  await page.getByRole("button", { name: "Review now" }).click();
  await expect(
    page.getByRole("button", { name: "Approve version" }),
  ).toBeVisible();
});
test("the client demo opens on mobile with a usable calendar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("link", { name: "Try the client workspace" }).click();
  await expect(page.locator("h1")).toHaveText("Overview");
  await page
    .getByLabel("Workspace section")
    .selectOption({ label: "Calendar" });
  const grid = page.locator(".agenda-grid");
  await expect(grid).toBeVisible();
  expect(await grid.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await page.getByRole("button", { name: "List", exact: true }).click();
  await page.getByRole("button", { name: /Editorial review/ }).click();
  await expect(page.locator("h1")).toHaveText("Meetings");
});
