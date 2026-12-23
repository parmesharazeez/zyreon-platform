import { test, expect } from "@playwright/test";
import { checkDraft, interceptGmail, support } from "./email";

test.beforeEach(async ({ context }) => interceptGmail(context));

test("copy email has a selectable fallback when clipboard access fails", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (email: string) => {
          if (location.pathname === "/diagnostic")
            throw new Error("No permission");
          document.body.dataset.copied = email;
        },
      },
    });
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", support);
  await expect(page.getByRole("status")).toHaveText("Copied");
  await page.goto("/diagnostic");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status")).toHaveText(support);
});

test("public email actions open separate Gmail tabs and preserve form progress", async ({
  page,
}) => {
  await page.goto("/");
  await checkDraft(page, page.locator("footer").getByText(support));
  await page.keyboard.press("Control+k");
  await checkDraft(page, page.getByText("Email (" + support + ")"));
  for (const [path, subject] of [
    ["/about", "Working with Zyreon"],
    ["/privacy", "Privacy request"],
    ["/terms", "Working with Zyreon"],
  ]) {
    await page.goto(path);
    await checkDraft(
      page,
      page.locator("main").getByText(support),
      support,
      subject,
    );
  }
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ["/contact", "/diagnostic"]) {
    await page.goto(path);
    const answer = page.getByRole("radio").nth(1);
    await answer.check();
    await checkDraft(
      page,
      page.getByRole("link", { name: "Email Parmeshar instead" }),
    );
    await expect(answer).toBeChecked();
  }
});

test("founder drafts preserve contact details, punctuation and message text", async ({
  page,
}) => {
  await page.goto("/demo");
  const jump = async (section: string) => {
    const search = page.getByLabel("Find a section");
    await search.fill(section);
    await search.press("Enter");
    await expect(page.locator("h1")).toHaveText(section);
  };
  await jump("Pipeline");
  await page.getByText("Add contact and follow-up").click();
  const contact = "Asha & Co";
  const email = "asha+studio@example.com";
  await page.getByLabel("Contact name").fill(contact);
  await page.getByLabel("Email address").fill(email);
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page
    .getByRole("row")
    .filter({ hasText: contact })
    .locator("summary")
    .click();
  const draft = page.getByRole("link", { name: "Open Gmail draft" });
  await checkDraft(page, draft, email, "", "Hello " + contact + ",\n\n");
  await jump("Outbox");
  const body = await page.locator(".panel.copy").innerText();
  await checkDraft(
    page,
    draft,
    await page.getByLabel("Recipient").inputValue(),
    body.split("\n")[0],
    body,
  );
});

for (const motion of ["reduce", "no-preference"] as const) {
  test(
    "journey tabs and keyboard navigation with motion " + motion,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: motion });
      await page.goto("/#journey");
      const tabs = page.getByRole("tab");
      await tabs.first().click();
      await page.keyboard.press("ArrowRight");
      await expect(tabs.nth(1)).toBeFocused();
      await expect(page.getByRole("tabpanel")).toContainText(
        "Agree on the work",
      );
      await page.keyboard.press("End");
      await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
      await expect(page.locator(".signed")).toHaveCSS(
        "animation-name",
        motion === "reduce" ? "none" : "emerge",
      );
      await tabs.first().click();
      await expect(page.locator(".recommendation")).toHaveCSS("opacity", "1");
      await expect(page.getByRole("tabpanel")).toContainText(
        "Find your starting point",
      );
    },
  );
}
