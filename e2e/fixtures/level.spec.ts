import { expect, test, type Page } from "@playwright/test";
import { expectHealthyPage, readSave, SAVE_KEY, trackErrors } from "../helpers";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

const stars = (page: Page, count: number) =>
  page.getByRole("img", { name: `${count} of 3 stars` }).first();

async function goToFix(page: Page) {
  await page.goto("/level/1");
  await button(page, "Take a look").click();
  await button(page, "Skip this part").click();
  await button(page, "Continue").click();
  await button(page, "Fix it").click();
  await expect(button(page, "Check")).toBeVisible();
}

async function answerFix(page: Page, answer: string) {
  await page.getByRole("radio", { name: answer }).click();
  await button(page, "Check").click();
}

test("a level runs through all five phases, and each phase is accessible", async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await page.getByRole("link", { name: "Start level 1" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Test level one",
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expectHealthyPage(page);

  await button(page, "Take a look").click();
  await expect(page.getByRole("heading", { level: 2 }).first()).toBeFocused();
  await expectHealthyPage(page);
  await button(page, "Turn on").click();
  await expect(page.getByText("That was the slow way.")).toBeVisible();
  await expectHealthyPage(page);
  await button(page, "Continue").click();

  await expect(
    page.getByRole("heading", { name: "Test concept" }),
  ).toBeFocused();
  await expectHealthyPage(page);
  await button(page, "Fix it").click();

  await answerFix(page, "Change each screen");
  await expect(page.getByText("Two screens were missed")).toBeVisible();
  await expectHealthyPage(page);
  await answerFix(page, "Change the shared value");

  await expect(
    page.getByText("Change it once, and it changes everywhere."),
  ).toBeVisible();
  await expect(stars(page, 2)).toBeAttached();
  await expectHealthyPage(page);
  await page.getByRole("radio", { name: "Nowhere" }).click();
  await button(page, "Check answer").click();
  await page.getByRole("radio", { name: "In one place" }).click();
  await button(page, "Check answer").click();
  await expect(
    page.getByText("One place means one change.").first(),
  ).toBeVisible();
  await expectHealthyPage(page);

  await page.getByRole("link", { name: /Test level two/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Test level two",
  );
  await page.goto("/levels");
  await expect(stars(page, 2)).toBeAttached();
  await expectHealthyPage(page);
  expect(errors).toEqual([]);
});

test("a refresh resumes the phase and keeps mistakes and the hint flag", async ({
  page,
}) => {
  await goToFix(page);
  await answerFix(page, "Change each screen");
  await page.reload();
  await expect(button(page, "Check")).toBeVisible();
  expect((await readSave(page)).current).toMatchObject({
    phase: "fix",
    mistakes: 1,
    hintUsed: false,
  });

  await page.goto("/");
  await page.getByRole("link", { name: "Continue with level 1" }).click();
  await answerFix(page, "Change the shared value");
  await page.reload();
  await expect(stars(page, 2)).toBeAttached();
});

test("a hint caps the attempt at 2 stars, and a replay can still earn 3", async ({
  page,
}) => {
  await goToFix(page);
  await expect(page.getByText(/2 stars/).first()).toBeVisible();
  await page.getByRole("button", { name: /hint/i }).click();
  await expect(
    page
      .getByRole("region", { name: "Hints" })
      .getByText("Think about sharing."),
  ).toBeVisible();
  await expectHealthyPage(page);
  await answerFix(page, "Change the shared value");
  expect((await readSave(page)).levels[1].stars).toBe(2);

  await button(page, "Play the fix again").click();
  await answerFix(page, "Change the shared value");
  await expect.poll(async () => (await readSave(page)).levels[1].stars).toBe(3);
});

test("a level can be finished with the keyboard only", async ({ page }) => {
  const press = async (
    name: string | RegExp,
    role: "button" | "link" | "radio" = "button",
  ) => {
    const target = page.getByRole(role, { name, exact: true }).first();
    await expect(target).toBeVisible();
    for (let i = 0; i < 40; i++) {
      if (
        await target.evaluate((element) => element === document.activeElement)
      )
        break;
      await page.keyboard.press("Tab");
    }
    await expect(target).toBeFocused();
    await page.keyboard.press(role === "radio" ? "Space" : "Enter");
  };
  await page.goto("/");
  await press("Start level 1", "link");
  await press("Take a look");
  await press("Turn on");
  await press("Continue");
  await press("Fix it");
  await press("Change the shared value", "radio");
  await press("Check");
  await expect(stars(page, 3)).toBeAttached();
});

test("a locked level names the level to finish first", async ({ page }) => {
  await page.goto("/level/2");
  await expect(
    page.getByRole("heading", { name: "Level 2 is locked" }),
  ).toBeVisible();
  await expectHealthyPage(page);
  await page.getByRole("link", { name: "Level 1: Test level one" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(button(page, "Take a look")).toBeVisible();
});

test("the game still works when storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await goToFix(page);
  await expect(page.getByText("Progress won't be kept")).toBeVisible();
  await answerFix(page, "Change the shared value");
  await expect(stars(page, 3)).toBeAttached();
});

test("a corrupt save is backed up and the player is told", async ({ page }) => {
  await page.goto("/");
  await page.evaluate((key) => localStorage.setItem(key, "{broken"), SAVE_KEY);
  await page.reload();
  await expect(
    page.getByText("We couldn't read your saved progress"),
  ).toBeVisible();
  expect(
    await page.evaluate(
      (key) => localStorage.getItem(`${key}:backup`),
      SAVE_KEY,
    ),
  ).toBe("{broken");
  await expectHealthyPage(page);
});

test("looking at another level keeps the attempt in progress", async ({
  page,
}) => {
  await goToFix(page);
  await answerFix(page, "Change the shared value");
  await page.getByRole("link", { name: /Test level two/ }).click();
  await button(page, "Take a look").click();
  await expect(button(page, "Turn on")).toBeVisible();
  await page.goto("/level/1");
  await expect(button(page, "Skip to the fix")).toBeVisible();
  await page.goto("/level/2");
  await expect(button(page, "Turn on")).toBeVisible();
});

test("two open tabs keep each other's progress", async ({ page, context }) => {
  await page.goto("/settings");
  const other = await context.newPage();
  await goToFix(other);
  await answerFix(other, "Change the shared value");
  await expect(stars(other, 3)).toBeAttached();
  await page.getByRole("radio", { name: "Dark" }).click();
  await expect(other.locator("html")).toHaveAttribute("data-theme", "dark");
  expect((await readSave(page)).levels[1].stars).toBe(3);
});
