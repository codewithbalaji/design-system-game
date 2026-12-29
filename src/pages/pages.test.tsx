import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { lazy, StrictMode, type ComponentType } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "@/app/App";
import { REAL_SYSTEMS } from "@/app/config";
import { saveWithStars, testLevels } from "@/app/testLevels";
import { appText } from "@/app/text";
import { loadSave, SAVE_KEY } from "@/game/storage/storage";
import { serializeSave } from "@/game/storage/transfer";
import type { LevelEntry, SaveData, Stars } from "@/game/types";
import { expectNoAxeViolations } from "@/test/axe";

interface Options {
  save?: SaveData;
  levels?: LevelEntry[];
  handbook?: ComponentType;
}

async function open(path: string, { save, levels, handbook }: Options = {}) {
  if (save) localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  const view = render(
    <StrictMode>
      <MemoryRouter initialEntries={[path]}>
        <App levels={levels ?? testLevels} {...(handbook && { handbook })} />
      </MemoryRouter>
    </StrictMode>,
  );
  // Some pages load when they open.
  await screen.findByRole("heading", { level: 1 });
  return { ...view, user: userEvent.setup() };
}

const h1 = (name: string) => screen.getByRole("heading", { level: 1, name });
const link = (name: string | RegExp) => screen.getByRole("link", { name });
const button = (name: string) => screen.getByRole("button", { name });
const all = (stars: Stars) => Array<Stars>(15).fill(stars);
const description = () =>
  document.querySelector('meta[name="description"]')?.getAttribute("content");

afterEach(() => {
  vi.restoreAllMocks();
});

describe("every page", () => {
  const Handbook = () => <h1 tabIndex={-1}>Handbook</h1>;
  it.each([
    ["/", "Design System Game", "Design System Game"],
    ["/levels", "Levels", "Levels | Design System Game"],
    ["/level/3", "Level 3 is locked", "Level 3 is locked | Design System Game"],
    [
      "/finish",
      "You're not there yet",
      "You're not there yet | Design System Game",
    ],
    ["/settings", "Settings", "Settings | Design System Game"],
    ["/nope", "Page not found", "Page not found | Design System Game"],
    ["/level/99", "Page not found", "Page not found | Design System Game"],
  ])(
    "%s has its heading and title, and passes axe",
    async (path, heading, title) => {
      const { container } = await open(path, { handbook: Handbook });
      expect(h1(heading)).toBeVisible();
      expect(document.title).toBe(title);
      // The first load leaves focus where the browser puts it.
      expect(document.body).toHaveFocus();
      await expectNoAxeViolations(container);
    },
  );

  it("changes the description per page", async () => {
    const meta = document.createElement("meta");
    meta.name = "description";
    document.head.append(meta);
    const { user } = await open("/");
    const home = description();
    await user.click(link("Settings"));
    await screen.findByRole("heading", { level: 1, name: "Settings" });
    expect(description()).not.toBe(home);
    meta.remove();
  });

  it("marks the current page in the navigation", async () => {
    await open("/levels");
    expect(link("Levels")).toHaveAttribute("aria-current", "page");
    expect(link("Settings")).not.toHaveAttribute("aria-current");
  });

  it("keeps unknown addresses out of search results", async () => {
    await open("/nope");
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex",
    );
  });
});

describe("navigation", () => {
  it("moves focus to the heading of the new page", async () => {
    const { user } = await open("/");
    await user.click(link("Settings"));
    await waitFor(() => expect(h1("Settings")).toHaveFocus());
    await user.click(link("Design System Game"));
    expect(h1("Design System Game")).toHaveFocus();
  });

  it("waits for a page that has to load, then moves focus", async () => {
    let arrive = () => {};
    const Handbook = lazy(
      () =>
        new Promise<{ default: ComponentType }>((resolve) => {
          arrive = () =>
            resolve({ default: () => <h1 tabIndex={-1}>Handbook</h1> });
        }),
    );
    const { user } = await open("/", { handbook: Handbook });
    await user.click(link("Handbook"));
    expect(screen.getByText(appText.loading)).toBeVisible();
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    await act(async () => arrive());
    await waitFor(() => expect(h1("Handbook")).toHaveFocus());
  });
});

describe("Home", () => {
  it("starts a new player at level 1", async () => {
    await open("/");
    expect(link("Start level 1")).toHaveAttribute("href", "/level/1");
    expect(
      screen.queryByRole("link", { name: "See what you built" }),
    ).toBeNull();
  });

  it("continues at the next level", async () => {
    await open("/", { save: saveWithStars([3, 1]) });
    expect(link("Continue with level 3")).toHaveAttribute("href", "/level/3");
  });

  it("leads to the finish when every level is done", async () => {
    await open("/", { save: saveWithStars(all(2)) });
    expect(screen.queryByRole("link", { name: /^Continue/ })).toBeNull();
    expect(link("See what you built")).toHaveAttribute("href", "/finish");
  });

  it("offers nothing to play in a build without levels", async () => {
    await open("/", { levels: [] });
    expect(screen.queryByRole("link", { name: /^Start/ })).toBeNull();
    expect(
      screen.queryByRole("link", { name: "See what you built" }),
    ).toBeNull();
  });
});

describe("Level map", () => {
  it("shows five chapters with 15 levels, progress and health", async () => {
    await open("/levels", { save: saveWithStars([3, 2]) });
    const chapters = screen.getAllByRole("region", { name: /^Chapter/ });
    expect(chapters).toHaveLength(5);
    expect(screen.getAllByRole("listitem")).toHaveLength(15);

    const [first] = chapters as [HTMLElement];
    expect(within(first).getByText("2 of 3 done")).toBeVisible();
    expect(within(first).getByText("5 of 9 stars")).toBeVisible();
    expect(screen.getByText("2 of 15 done")).toBeVisible();
    expect(screen.getByRole("meter", { name: "Consistency" })).toHaveAttribute(
      "aria-valuenow",
      "31",
    );
  });

  it("links open levels and says what to finish for locked ones", async () => {
    await open("/levels", { save: saveWithStars([3]) });
    expect(link("Continue with level 2")).toHaveAttribute("href", "/level/2");
    expect(link("Level 2: Topic 2")).toHaveAttribute("href", "/level/2");
    expect(screen.queryByRole("link", { name: "Level 3: Topic 3" })).toBeNull();
    expect(screen.getAllByText("Finish level 2 first")).toHaveLength(13);
  });

  it("leads to the finish when every level is done", async () => {
    await open("/levels", { save: saveWithStars(all(1)) });
    expect(link("See what you built")).toHaveAttribute("href", "/finish");
  });
});

describe("Finish", () => {
  it("says what is left without showing the fixed Plank", async () => {
    await open("/finish", { save: saveWithStars([3, 3, 3, 1]) });
    expect(screen.getByText(/^11 levels left/)).toBeVisible();
    expect(screen.queryByText(/Chapter 1/)).toBeNull();
    expect(screen.getByText("Chapter 2: The parts")).toBeVisible();
    expect(screen.getByText("1 of 3 done")).toBeVisible();
    expect(screen.queryByRole("figure")).toBeNull();
    expect(link("Continue with level 5")).toHaveAttribute("href", "/level/5");
  });

  it("is not finished in a build without levels", async () => {
    await open("/finish", { levels: [] });
    expect(h1("You're not there yet")).toBeVisible();
  });

  it("shows Plank before and after, stars, replays and next steps", async () => {
    const stars = all(3);
    stars[1] = 1;
    stars[8] = 2;
    const { container } = await open("/finish", { save: saveWithStars(stars) });
    expect(h1("You fixed Plank")).toBeVisible();
    const [before, after] = screen.getAllByRole("figure");
    expect(before).toHaveTextContent("Nothing matches yet");
    expect(after).toHaveTextContent("consistent, readable and calm");
    expect(screen.getByText("42 of 45 stars")).toBeVisible();

    const replay = screen.getByRole("region", { name: "Worth another look" });
    expect(
      within(replay)
        .getAllByRole("link")
        .map((item) => item.getAttribute("href")),
    ).toEqual(["/level/2", "/level/9"]);

    expect(link("Open the Handbook")).toHaveAttribute("href", "/handbook");
    for (const { name, url } of REAL_SYSTEMS) {
      expect(link(name)).toHaveAttribute("href", url);
      expect(link(name)).toHaveAttribute("rel", "noreferrer");
    }
    await expectNoAxeViolations(container);
  });

  it("has nothing to replay with 3 stars everywhere", async () => {
    await open("/finish", { save: saveWithStars(all(3)) });
    expect(screen.getByText("45 of 45 stars")).toBeVisible();
    expect(screen.getByText(appText.finish.replay.none)).toBeVisible();
  });
});

describe("Settings", () => {
  const stored = () => loadSave().save;
  const file = (text: string) =>
    new File([text], "progress.json", { type: "application/json" });
  const importFile = async (
    user: ReturnType<typeof userEvent.setup>,
    content: File,
  ) => {
    const input = document.querySelector<HTMLInputElement>("input[type=file]");
    if (!input) throw new Error("No file input");
    await user.upload(input, content);
  };

  it("saves the timer and unlock switches, without giving stars", async () => {
    const { user } = await open("/settings");
    await user.click(screen.getByRole("switch", { name: "Hide the timer" }));
    await user.click(screen.getByRole("switch", { name: "Unlock all levels" }));
    expect(stored().settings).toMatchObject({
      hideTimer: true,
      unlockAll: true,
    });
    expect(stored().levels).toEqual({});

    await user.click(link("Levels"));
    expect(link("Level 15: Topic 15")).toBeVisible();
    expect(screen.getByText("0 of 45 stars")).toBeVisible();
  });

  it("exports a file that can be imported again", async () => {
    const save = saveWithStars([3, 2]);
    let blob: Blob | undefined;
    URL.createObjectURL = vi.fn((value: Blob) => {
      blob = value;
      return "blob:test";
    });
    URL.revokeObjectURL = vi.fn();
    let name = "";
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      name = this.download;
    });
    const { user } = await open("/settings", { save });
    await user.click(button("Export progress"));
    expect(name).toMatch(/^design-system-game-\d{4}-\d{2}-\d{2}\.json$/);
    expect(await blob?.text()).toBe(serializeSave(save));
    expect(screen.getByText(/in your downloads/)).toBeVisible();
  });

  it("asks before replacing progress, and does nothing on cancel", async () => {
    const save = saveWithStars([1]);
    const { user } = await open("/settings", { save });
    const incoming = saveWithStars([3, 3]);
    await importFile(user, file(serializeSave(incoming)));

    const dialog = await screen.findByRole("dialog", {
      name: "Replace your progress?",
    });
    expect(dialog).toHaveTextContent(
      "The file has 2 finished levels and 6 stars.",
    );
    expect(dialog).toHaveTextContent(
      "You have 1 finished level and 1 star right now.",
    );
    await expectNoAxeViolations(dialog);
    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(stored().levels[1]?.stars).toBe(1);

    await importFile(user, file(serializeSave(incoming)));
    await screen.findByRole("dialog");
    await user.click(button("Replace progress"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(stored().levels).toEqual(incoming.levels);
    expect(
      screen.getByText("Imported 2 finished levels and 6 stars."),
    ).toBeVisible();
  });

  it.each([
    ["text", "hello", appText.settings.importErrors["not-json"]],
    ["another JSON file", '{"a":1}', appText.settings.importErrors.invalid],
    ["a huge file", "1".repeat(100_001), appText.settings.importErrors.invalid],
    [
      "a newer save",
      JSON.stringify({ ...saveWithStars([]), version: 2 }),
      appText.settings.importErrors["newer-version"],
    ],
  ])("explains why %s can't be imported", async (_, content, message) => {
    const { user } = await open("/settings", { save: saveWithStars([2]) });
    await importFile(user, file(content));
    expect(await screen.findByText(message, { exact: false })).toBeVisible();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(stored().levels[1]?.stars).toBe(2);
  });

  it("explains a file that can't be read", async () => {
    const { user } = await open("/settings");
    const broken = file("{}");
    broken.text = () => Promise.reject(new DOMException("gone"));
    await importFile(user, broken);
    expect(
      await screen.findByText(appText.settings.importErrors.unreadable, {
        exact: false,
      }),
    ).toBeVisible();
  });

  it("resets progress only after confirming, and keeps settings", async () => {
    const save = saveWithStars([3, 2]);
    save.settings.theme = "dark";
    const { user } = await open("/settings", { save });
    await user.click(button("Reset progress"));
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "You will lose 2 finished levels and 5 stars",
    );
    await user.keyboard("{Escape}");
    expect(stored().levels[1]?.stars).toBe(3);
    expect(button("Reset progress")).toHaveFocus();

    await user.click(button("Reset progress"));
    const dialog = screen.getByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: "Reset progress" }),
    );
    expect(stored().levels).toEqual({});
    expect(stored().settings.theme).toBe("dark");
    expect(screen.getByText(appText.settings.resetDone)).toBeVisible();
  });
});
