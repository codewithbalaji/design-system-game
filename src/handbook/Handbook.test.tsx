import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { GameProvider } from "@/game/state/GameContext";
import { createDefaultSave } from "@/game/storage/defaults";
import { SAVE_KEY } from "@/game/storage/storage";
import type { LevelEntry, SaveData } from "@/game/types";
import { Handbook } from "@/pages/Handbook";
import { expectNoAxeViolations } from "@/test/axe";
import {
  firstTestLevel,
  secondTestLevel,
} from "@/test/fixtures/levels/content";
import { entries } from "./entries";

const load = () => Promise.reject(new Error("not used"));
// Test levels 1, 2 and 3. Levels 4 to 15 are not in this build.
const levels: LevelEntry[] = [
  { content: firstTestLevel, load },
  { content: secondTestLevel, load },
  { content: { ...secondTestLevel, id: 3, title: "Test level three" }, load },
];

function renderHandbook(path = "/handbook", save: Partial<SaveData> = {}) {
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify({ ...createDefaultSave(), ...save }),
  );
  return render(
    <GameProvider levels={levels}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/handbook" element={<Handbook />} />
          <Route path="*" element={<p>Another page</p>} />
        </Routes>
      </MemoryRouter>
    </GameProvider>,
  );
}

const done = { stars: 2, completedAt: "2026-01-01T00:00:00.000Z" } as const;
const entry = (name: string) => within(screen.getByRole("article", { name }));
const search = () => screen.getByRole("searchbox", { name: /Search/ });

describe("Handbook", () => {
  it("shows every entry in topic groups", () => {
    renderHandbook();
    expect(document.title).toMatch(/^Handbook/);
    // Nested cards are not articles, so this counts entries only.
    expect(screen.getAllByRole("article")).toHaveLength(entries.length);
    expect(screen.getByRole("region", { name: "Layout" })).toBeInTheDocument();
    expect(
      screen.getByRole("group", { name: "Example: Carousel" }),
    ).toBeInTheDocument();
  });

  it("finds the trash icon, and announces the count once typing stops", async () => {
    renderHandbook();
    await userEvent.type(search(), "delete");
    expect(entry("Trash icon")).toBeTruthy();
    expect(screen.queryByRole("article", { name: "Grid" })).toBeNull();
    const count = screen.getAllByRole("article").length;
    const message = `${count} entries for “delete”`;
    expect(screen.getAllByText(message)).toHaveLength(1);
    await waitFor(() => {
      expect(screen.getAllByText(message)).toHaveLength(2);
    });
  });

  it("helps when nothing is found, and clears the search", async () => {
    renderHandbook();
    const user = userEvent.setup();
    await user.type(search(), "zebra");
    expect(
      screen.getByRole("heading", { name: "Nothing found for “zebra”" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Design token" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(search()).toHaveValue("");
    expect(search()).toHaveFocus();
    expect(screen.getAllByRole("article")).toHaveLength(entries.length);
  });

  it("opens and focuses the entry in the address", () => {
    renderHandbook("/handbook#token");
    const heading = screen.getByRole("heading", { name: "Design token" });
    expect(heading).toHaveFocus();
    const details = heading.closest("article")?.querySelector("details");
    expect(details).toHaveAttribute("open");
  });

  it("ignores an unknown anchor", () => {
    renderHandbook("/handbook#nothing");
    expect(document.body).toHaveFocus();
  });

  it("follows a related link out of a search", async () => {
    renderHandbook("/handbook#token");
    const user = userEvent.setup();
    await user.type(search(), "trash");
    expect(screen.queryByRole("article", { name: "Terminology" })).toBeNull();
    const link = entry("Trash icon").getByText("Terminology");
    await user.click(link);
    expect(search()).toHaveValue("");
    expect(screen.getByRole("heading", { name: "Terminology" })).toHaveFocus();
  });

  it("jumps to a group", async () => {
    renderHandbook();
    const topics = within(screen.getByRole("navigation", { name: "Topics" }));
    await userEvent.click(topics.getByRole("link", { name: "Layout" }));
    expect(screen.getByRole("heading", { name: "Layout" })).toHaveFocus();
  });

  it("marks played entries and links only to unlocked levels", () => {
    renderHandbook("/handbook", { levels: { 1: done } });
    expect(entry("Design system").getByText("Played")).toBeInTheDocument();
    const why = entry("Why you need one");
    expect(why.queryByText("Played")).toBeNull();
    expect(
      why.getByRole("link", { name: "Level 2: Test level two" }),
    ).toHaveAttribute("href", "/level/2");
    const locked = entry("Design system vs component library");
    expect(locked.queryByRole("link", { name: /Level 3/ })).toBeNull();
    expect(
      locked.getByText(/Level 3: Test level three \(locked\)/),
    ).toBeInTheDocument();
  });

  it("does not link to a level outside this build, even when all are unlocked", () => {
    const { settings } = createDefaultSave();
    renderHandbook("/handbook", {
      settings: { ...settings, unlockAll: true },
    });
    const audit = entry("Visual audit");
    expect(audit.queryByRole("link", { name: /Level/ })).toBeNull();
    expect(audit.getByText(/Level 8 \(locked\)/)).toBeInTheDocument();
  });

  it("opens external links without a referrer", () => {
    renderHandbook("/handbook#design-system-examples");
    const links = entry("Design system examples").getAllByRole("link");
    const external = links.filter((link) =>
      link.getAttribute("href")?.startsWith("https"),
    );
    expect(external).toHaveLength(4);
    for (const link of external) {
      expect(link).toHaveAttribute("rel", "noreferrer");
    }
  });

  it("has no axe violations while browsing, searching or empty", async () => {
    const { container } = renderHandbook("/handbook#logo", {
      levels: { 1: done },
    });
    await act(() => expectNoAxeViolations(container));
    await userEvent.type(search(), "trash");
    await act(() => expectNoAxeViolations(container));
    await userEvent.type(search(), "zzz");
    await act(() => expectNoAxeViolations(container));
  }, 30_000);
});
