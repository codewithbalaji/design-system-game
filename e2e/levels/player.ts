import { expect, type Locator, type Page } from "@playwright/test";
import { shellText } from "../../src/game/components/shellText";

/**
 * How a test operates the game. The drivers in this folder say what to do, so
 * the same playthrough works with a mouse and with only a keyboard.
 */
export interface Player {
  page: Page;
  /** Presses a button or follows a link. */
  press(target: Locator): Promise<void>;
  /** Two presses, too quick for the page to answer in between. */
  pressTwice(target: Locator): Promise<void>;
  /** Selects a radio button. */
  choose(target: Locator): Promise<void>;
  /** Turns a checkbox or switch on or off. */
  toggle(target: Locator): Promise<void>;
  /** Moves a slider to a value of its own scale. */
  slide(target: Locator, value: number): Promise<void>;
  /** Called in every state worth checking. Tests decide what to check there. */
  checkpoint(name: string): Promise<void>;
}

type Checkpoint = Player["checkpoint"];
const nothing: Checkpoint = async () => {};

export function pointer(page: Page, checkpoint = nothing): Player {
  return {
    page,
    press: (target) => target.click(),
    pressTwice: (target) => target.dblclick(),
    choose: async (target) => {
      await target.click();
      await expect(target).toBeChecked();
    },
    toggle: (target) => target.click(),
    slide: async (target, value) => {
      await target.fill(String(value));
      await expect(target).toHaveValue(String(value));
    },
    checkpoint: async (name) => {
      await sceneIsReady(page);
      await checkpoint(name);
    },
  };
}

/** Uses Tab, arrows, Space and Enter. Fails when an action loses the focus. */
export function keyboard(page: Page): Player {
  const isFocused = (target: Locator) =>
    target.evaluate((element) => element === document.activeElement);

  /** Tabs forward, as a player does. More presses than any page has stops is a trap. */
  async function tabTo(target: Locator) {
    await expect(target).toBeVisible();
    await expect(target).toBeEnabled();
    for (let presses = 0; presses < 150; presses++) {
      if (await isFocused(target)) break;
      await page.keyboard.press("Tab");
    }
    await expect(target).toBeFocused();
    expect(
      await target.evaluate((element) => element.matches(":focus-visible")),
      "focus is visible",
    ).toBe(true);
  }

  /** Straight after the key, without waiting: focus may not be lost for a moment. */
  async function keepsFocus(action: string) {
    const lost = await page.evaluate(
      () =>
        document.activeElement === null ||
        document.activeElement === document.body,
    );
    expect(lost, `focus is lost after ${action}`).toBe(false);
  }

  return {
    page,
    press: async (target) => {
      const isLink = await target.evaluate((element) => element.matches("a"));
      await tabTo(target);
      await page.keyboard.press("Enter");
      // A new page can load first. Then focus goes to its heading.
      if (isLink)
        await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
      else await keepsFocus(`pressing ${target}`);
    },
    pressTwice: async (target) => {
      await tabTo(target);
      await page.keyboard.press("Enter");
      await page.keyboard.press("Enter");
      await keepsFocus(`pressing ${target} twice`);
    },
    choose: async (target) => {
      await expect(target).toBeVisible();
      const radios = target
        .locator("xpath=ancestor::*[@role='radiogroup'][1]")
        .getByRole("radio");
      const position = (locator: Locator) =>
        locator.evaluateAll((elements) =>
          elements.findIndex((element) => element === document.activeElement),
        );
      const labels = await radios.evaluateAll((elements) => elements.length);
      let current = await position(radios);
      for (let presses = 0; current === -1 && presses < 150; presses++) {
        await page.keyboard.press("Tab");
        current = await position(radios);
      }
      expect(current, "the options can be reached with Tab").not.toBe(-1);
      for (let presses = 0; presses < labels; presses++) {
        if (await isFocused(target)) break;
        await page.keyboard.press("ArrowDown");
        current = (current + 1) % labels;
        await expect(radios.nth(current)).toBeFocused();
      }
      await page.keyboard.press("Space");
      await expect(target).toBeChecked();
      await keepsFocus(`choosing ${target}`);
    },
    toggle: async (target) => {
      await tabTo(target);
      await page.keyboard.press("Space");
      await keepsFocus(`toggling ${target}`);
    },
    slide: async (target, value) => {
      await tabTo(target);
      const steps = await target.evaluate(
        (element, goal) =>
          (goal - (element as HTMLInputElement).valueAsNumber) /
          Number((element as HTMLInputElement).step || 1),
        value,
      );
      const key = steps > 0 ? "ArrowRight" : "ArrowLeft";
      for (let i = 0; i < Math.abs(steps); i++) await page.keyboard.press(key);
      await expect(target).toHaveValue(String(value));
      await keepsFocus(`moving ${target}`);
    },
    checkpoint: () => sceneIsReady(page),
  };
}

/** The interactive part of a level loads on its own. */
const sceneIsReady = (page: Page) =>
  expect(page.getByText(shellText.scenes.loading)).toHaveCount(0);

export const button = (scope: Page | Locator, name: string | RegExp) =>
  scope.getByRole("button", { name, exact: true });

export const radio = (scope: Page | Locator, name: string) =>
  scope.getByRole("radio", { name, exact: true });

export const checkbox = (scope: Page | Locator, name: string) =>
  scope.getByRole("checkbox", { name, exact: true });

/** For names that go on with a detail. */
export const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);

/** Reads the answer out of a level's data, and fails when it is not there. */
export function find<T>(list: readonly T[], matches: (item: T) => boolean): T {
  const item = list.find(matches);
  if (item === undefined) throw new Error("The level has no such item");
  return item;
}

/** Text that people can see. The live region often holds the same words. */
export const visibleText = (scope: Page | Locator, text: string) =>
  scope
    .getByText(text, { exact: true })
    .and(scope.locator(":not([data-testid='live-region'])"));
