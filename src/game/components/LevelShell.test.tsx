import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, useLayoutEffect } from "react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createDefaultSave } from "@/game/storage/defaults";
import { GameProvider } from "@/game/state/GameContext";
import { useGame } from "@/game/state/useGame";
import type {
  LevelContent,
  LevelEntry,
  LevelScenes,
  SaveData,
  SceneProps,
} from "@/game/types";
import { expectNoAxeViolations } from "@/test/axe";
import { LevelShell } from "./LevelShell";
import { SceneLayout } from "./SceneLayout";

const levelContent = (id: number, title: string): LevelContent => ({
  id,
  slug: `level-${id}`,
  chapter: 1,
  title,
  minutes: 1,
  brief: { from: "mira", text: "Make the buttons match." },
  struggleOutro: "That was the slow way.",
  concept: { name: "Shared value", text: "Change it once." },
  withoutThis: "Everyone decides again.",
  takeaway: "Decide once.",
  hints: ["Nudge.", "Nearly the answer."],
  recall: { question: "Where?", correct: "Here", wrong: ["There"], why: "So." },
  code: [{ label: "Token", language: "css", source: ":root {}" }],
  meters: { consistency: 1, accessibility: 0, speed: 1 },
  handbook: [],
});

const scene = (name: string) =>
  function Scene({ onMistake, onComplete }: SceneProps) {
    return (
      <SceneLayout
        instructions={<p>{name} instructions</p>}
        scene={<p>Plank here</p>}
        controls={
          <>
            <button onClick={() => onMistake()}>Answer wrong</button>
            <button onClick={() => onComplete()}>Answer right</button>
          </>
        }
      />
    );
  };

const scenes: LevelScenes = {
  Struggle: scene("Struggle"),
  Fix: scene("Fix"),
  ConceptVisual: () => <p>The visual</p>,
};

let levels: LevelEntry[];
let save: SaveData;

function ShowSave() {
  const game = useGame();
  useLayoutEffect(() => {
    save = game.save;
  }, [game.save]);
  return null;
}

function renderLevel(initial: Partial<SaveData> = {}, index = 0) {
  localStorage.setItem(
    "design-system-game",
    JSON.stringify({ ...createDefaultSave(), ...initial }),
  );
  const entry = levels[index];
  if (!entry) throw new Error("No such level");
  const view = render(
    <StrictMode>
      <MemoryRouter initialEntries={["/level/1"]}>
        <GameProvider levels={levels}>
          <ShowSave />
          <Routes>
            <Route path="/level/1" element={<LevelShell entry={entry} />} />
            <Route path="*" element={<p>Another page</p>} />
          </Routes>
        </GameProvider>
      </MemoryRouter>
    </StrictMode>,
  );
  return { ...view, user: userEvent.setup() };
}

const button = (name: string) => screen.findByRole("button", { name });
const heading = (name: string) =>
  screen.getByRole("heading", { level: 2, name });
const done = {
  1: { stars: 3 as const, completedAt: "2026-01-01T00:00:00.000Z" },
};
const inFix = {
  levelId: 1,
  phase: "fix" as const,
  mistakes: 0,
  hintUsed: false,
};

beforeEach(() => {
  const load = async () => scenes;
  levels = [
    { content: levelContent(1, "First"), load },
    { content: levelContent(2, "Second"), load: vi.fn(load) },
  ];
});

describe("LevelShell", () => {
  it("runs the five phases, moves focus and announces the result", async () => {
    const { container, user } = renderLevel();
    expect(
      screen.getByRole("heading", { level: 1, name: "Level 1: First" }),
    ).toBeVisible();
    expect(save.current).toBeNull();
    expect(document.body).toHaveFocus();
    expect(
      screen.queryByRole("button", { name: "Skip to the fix" }),
    ).toBeNull();
    await expectNoAxeViolations(container);

    await user.click(await button("Take a look"));
    expect(heading("Try it first")).toHaveFocus();
    await user.click(await button("Answer wrong"));
    expect(save.current?.mistakes).toBe(0);
    await expectNoAxeViolations(container);
    await user.click(await button("Answer right"));
    expect(heading("Why that was hard")).toHaveFocus();
    expect(screen.getByText("That was the slow way.")).toBeVisible();
    expect(save.current?.phase).toBe("struggle");

    await user.click(await button("Continue"));
    expect(heading("Shared value")).toHaveFocus();
    expect(await screen.findByText("The visual")).toBeVisible();
    await expectNoAxeViolations(container);

    await user.click(await button("Fix it"));
    expect(heading("Fix it")).toHaveFocus();
    await user.click(await button("Answer wrong"));
    expect(save.current?.mistakes).toBe(1);
    await expectNoAxeViolations(container);
    await user.click(await button("Answer right"));

    expect(heading("What changed")).toHaveFocus();
    expect(screen.getByTestId("live-region")).toHaveTextContent(
      "2 of 3 stars. You made 1 mistake. Finish with no mistakes and no hints to earn 3. This level adds 40 to Consistency. This level adds 40 to Speed of change.",
    );
    expect(await screen.findByText("Before")).toBeVisible();
    expect(levels[1]?.load).toHaveBeenCalled();
    await expectNoAxeViolations(container);
  });

  it("can be played with the keyboard only", async () => {
    const { user } = renderLevel();
    const press = async (name: string) => {
      const target = await button(name);
      for (let i = 0; i < 20 && document.activeElement !== target; i++) {
        await user.tab();
      }
      expect(target).toHaveFocus();
      await user.keyboard("{Enter}");
    };
    await press("Take a look");
    await press("Skip this part");
    await press("Continue");
    await press("Fix it");
    await press("Answer right");
    expect(screen.getByRole("img", { name: "3 of 3 stars" })).toBeVisible();
  });

  it("shows hints and skip in Struggle, and carries a used hint into Fix", async () => {
    const { user } = renderLevel();
    await user.click(await button("Take a look"));
    await user.click(await button("Show a hint"));
    expect(save.current?.hintUsed).toBe(true);
    await user.click(await button("Skip this part"));
    await user.click(await button("Continue"));
    expect(screen.queryByText("Nudge.")).not.toBeInTheDocument();
    await user.click(await button("Fix it"));
    expect(await screen.findByText("Nudge.")).toBeVisible();
    await user.click(await button("Answer right"));
    expect(screen.getByRole("img", { name: "2 of 3 stars" })).toBeVisible();
  });

  it("resumes at the saved phase without moving focus", async () => {
    renderLevel({ current: { ...inFix, mistakes: 2, hintUsed: true } });
    expect(await screen.findByText("Fix instructions")).toBeVisible();
    expect(document.body).toHaveFocus();
    expect(screen.queryByText(/limits this attempt/)).not.toBeInTheDocument();
    expect(save.current).toMatchObject({ mistakes: 2, hintUsed: true });
  });

  it("keeps an attempt on another level until this one starts", async () => {
    const { user } = renderLevel({ current: { ...inFix, levelId: 2 } });
    expect(save.current).toMatchObject({ levelId: 2, phase: "fix" });
    await user.click(await button("Take a look"));
    expect(save.current).toMatchObject({ levelId: 1, phase: "struggle" });
  });

  it("offers a completed level from Fix, and Result can replay both ways", async () => {
    const { user } = renderLevel({ levels: done });
    await user.click(await button("Skip to the fix"));
    await user.click(await button("Answer wrong"));
    await user.click(await button("Answer right"));
    expect(screen.getByText("Your best is still 3 of 3 stars.")).toBeVisible();

    await user.click(await button("Play the fix again"));
    expect(save.current).toMatchObject({ phase: "fix", mistakes: 0 });
    expect(heading("Fix it")).toHaveFocus();
    await user.click(await button("Answer right"));
    await user.click(await button("Play again"));
    expect(save.current).toMatchObject({ phase: "brief", mistakes: 0 });
    expect(heading("Message from Mira")).toHaveFocus();
  });

  it.each(["Next level: Second", "Back to levels"])(
    "finishes the attempt when leaving Result through %s",
    async (name) => {
      const { user } = renderLevel({ current: { ...inFix } });
      await user.click(await button("Answer right"));
      const link = screen.getAllByRole("link", { name }).at(-1);
      if (!link) throw new Error("No link");
      await user.click(link);
      expect(await screen.findByText("Another page")).toBeVisible();
      expect(save.current).toBeNull();
    },
  );

  it("keeps the phase when leaving before Result", async () => {
    const { user } = renderLevel({ current: { ...inFix } });
    await user.click(screen.getByRole("link", { name: "Back to levels" }));
    expect(save.current).toMatchObject({ phase: "fix" });
  });

  it("has no next link after the last level", async () => {
    levels = levels.slice(0, 1);
    const { user } = renderLevel({ current: { ...inFix } });
    await user.click(await button("Answer right"));
    expect(screen.getByText("That was the last level.")).toBeVisible();
    expect(screen.queryByRole("link", { name: /Next/ })).toBeNull();
    expect(
      screen.getByRole("link", { name: "See how Plank turned out" }),
    ).toHaveAttribute("href", "/finish");
  });

  it("uses the level's own comparison", async () => {
    levels[0] = {
      content: levelContent(1, "First"),
      load: async () => ({
        ...scenes,
        Before: () => <p>Old</p>,
        After: () => <p>New</p>,
      }),
    };
    const { user } = renderLevel({ current: { ...inFix } });
    await user.click(await button("Answer right"));
    expect(screen.getByText("Old")).toBeVisible();
    expect(screen.getByText("New")).toBeVisible();
  });

  it("shows loading, then lets the player try again after a failure", async () => {
    let fail = () => {};
    const load = vi
      .fn<LevelEntry["load"]>()
      .mockResolvedValue(scenes)
      .mockImplementationOnce(() => new Promise((_, no) => (fail = () => no())))
      .mockImplementationOnce(
        () => new Promise((_, no) => (fail = () => no())),
      );
    levels[0] = { content: levelContent(1, "First"), load };
    const { user, container } = renderLevel({ current: { ...inFix } });
    expect(screen.getByText("Loading this part")).toBeVisible();
    await act(async () => fail());
    expect(await screen.findByText("This part didn't load")).toBeVisible();
    await expectNoAxeViolations(container);
    await user.click(await button("Try again"));
    expect(await screen.findByText("Fix instructions")).toBeVisible();
  });

  it("contains a crash and restarts the level", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    levels[0] = {
      content: levelContent(1, "First"),
      load: async () => ({
        ...scenes,
        Fix: () => {
          throw new Error("Broken scene");
        },
      }),
    };
    const { user, container } = renderLevel({ current: { ...inFix } });
    const title = await screen.findByRole("heading", {
      level: 1,
      name: "This level stopped working",
    });
    await waitFor(() => expect(title).toHaveFocus());
    expect(
      within(container).getByRole("link", { name: "Back to levels" }),
    ).toHaveAttribute("href", "/levels");
    await expectNoAxeViolations(container);
    await user.click(await button("Restart level"));
    expect(await button("Take a look")).toBeVisible();
    expect(save.current).toMatchObject({ phase: "brief" });
    expect(
      screen.getByRole("heading", { level: 1, name: "Level 1: First" }),
    ).toHaveFocus();
  });
});
