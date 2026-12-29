import { expect, test, type Page } from "@playwright/test";
import {
  productionHeaders,
  seedSave,
  trackErrors,
  trackRequests,
  useProductionHeaders,
  withStars,
} from "../helpers";

/** The playthrough covers all levels with the same policy. */
const pages = [
  "/",
  "/levels",
  "/level/1",
  "/handbook",
  "/handbook#modal",
  "/settings",
  "/finish",
  "/nope",
];

/** Everything the browser blocked, including what it does not log. */
async function trackViolations(page: Page) {
  const violations: string[] = [];
  await page.exposeFunction("reportViolation", (text: string) =>
    violations.push(text),
  );
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      const { reportViolation } = window as unknown as {
        reportViolation: (text: string) => void;
      };
      reportViolation(`${event.violatedDirective}: ${event.blockedURI}`);
    });
  });
  return violations;
}

for (const path of pages) {
  test(`${path} works with the security policy of the host`, async ({
    page,
  }) => {
    await useProductionHeaders(page);
    const violations = await trackViolations(page);
    const errors = trackErrors(page);
    const external = trackRequests(page);
    await seedSave(page, { levels: withStars(Array(15).fill(2)) });
    const response = await page.goto(path);
    expect(response?.headers()["content-security-policy"]).toBe(
      productionHeaders()["Content-Security-Policy"],
    );
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
}

test("the policy in these tests does block scripts in the page", async ({
  page,
}) => {
  await useProductionHeaders(page);
  const violations = await trackViolations(page);
  await page.goto("/");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "document.title = 'hacked'";
    document.body.append(script);
  });
  await expect.poll(() => violations).toEqual(["script-src-elem: inline"]);
  await expect(page).not.toHaveTitle("hacked");
});
