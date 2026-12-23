import {
  expect,
  type Page,
  type Locator,
  type BrowserContext,
} from "@playwright/test";
export const support = "zyreonsupport@gmail.com";
export async function checkDraft(
  page: Page,
  control: Locator,
  to = support,
  subject = "Working with Zyreon",
  body = "",
) {
  const original = page.url();
  const [tab] = await Promise.all([
    page.context().waitForEvent("page", { timeout: 8000 }),
    control.click(),
  ]);
  await tab.waitForLoadState("domcontentloaded");
  const { origin, pathname, searchParams } = new URL(tab.url());
  expect(origin + pathname).toBe("https://mail.google.com/mail/");
  expect(searchParams.get("view")).toBe("cm");
  expect(searchParams.get("to")).toBe(to);
  expect(searchParams.get("su") || "").toBe(subject);
  expect(searchParams.get("body") || "").toBe(body);
  expect(await tab.evaluate(() => window.opener)).toBeNull();
  expect(page.url()).toBe(original);
  await tab.close();
}

export async function interceptGmail(context: BrowserContext) {
  // Keep test draft contents local, including the first request of a popup.
  await context.route("https://mail.google.com/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/html", body: "Draft" }),
  );
}
