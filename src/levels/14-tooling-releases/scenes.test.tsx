import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LiveRegion } from "@/game/components/LiveRegion";
import type { SceneProps } from "@/game/types";
import { expectNoAxeViolations } from "@/test/axe";
import { releaseText, struggleText, toolsText } from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual, Before, After } = scenes;
const user = userEvent.setup();
const press = (name: string | RegExp) =>
  user.click(screen.getByRole("button", { name }));
const pick = (role: "radio" | "checkbox", name = "") =>
  user.click(screen.getByRole(role, { name }));

function show(Scene: typeof Fix) {
  const onMistake = vi.fn<SceneProps["onMistake"]>();
  const onComplete = vi.fn<SceneProps["onComplete"]>();
  const view = render(
    <LiveRegion>
      <Scene onMistake={onMistake} onComplete={onComplete} />
    </LiveRegion>,
  );
  return { ...view, onMistake, onComplete };
}

it("surprises both teams in the struggle", async () => {
  const { container, onComplete } = show(Struggle);
  await press(struggleText.publish);
  expect(screen.getByText(struggleText.reports.billing)).toBeVisible();
  expect(screen.getByText(struggleText.prompt)).toHaveFocus();
  await press(struggleText.answers.fine);
  expect(screen.queryByRole("button", { name: "Continue" })).toBeNull();
  await press(struggleText.answers.undo);
  await expectNoAxeViolations(container);
  await press("Continue");
  expect(onComplete).toHaveBeenCalledOnce();
});

it("has accessible pictures", async () => {
  const { container } = render(
    <>
      <ConceptVisual />
      {Before && <Before />}
      {After && <After />}
    </>,
  );
  await expectNoAxeViolations(container);
});

describe("the fix", () => {
  /** Plays everything. The first `wrong` releases are answered wrongly once. */
  async function play(wrong: number) {
    const view = show(Fix);
    for (let i = 0; i < 6; i++) {
      const change = releaseText.changes.find(({ label }) =>
        screen.queryByRole("group", { name: `${i + 1} of 6: ${label}` }),
      );
      if (!change) throw new Error("No change on screen");
      const answer = releaseText.answers[change.id];
      const labelOf = (isRight: boolean) =>
        releaseText.types.find((t) => (t.value === answer) === isRight)?.label;
      if (i < wrong) {
        await pick("radio", labelOf(false));
        await press("Check answer");
      }
      await pick("radio", labelOf(true));
      await press("Check answer");
      await press("Continue");
    }
    expect(view.onMistake).toHaveBeenCalledTimes(wrong);

    for (let i = 0; i < 5; i++) {
      const tool = toolsText.tools.find(({ label }) =>
        screen.queryByRole("group", { name: `${i + 1} of 5: ${label}` }),
      );
      if (!tool) throw new Error("No tool on screen");
      const answer = toolsText.answers[tool.id];
      await pick(
        "radio",
        toolsText.jobs.find(({ value }) => value === answer)?.label,
      );
      await press("Check answer");
      await press("Continue");
    }

    for (const name of [
      "Story added to the catalog",
      "Tests added",
      "Keyboard checked",
      "Dark mode checked",
      "Looks fine on my screen",
    ])
      await pick("checkbox", name);
    await press("Check answer");
    expect(view.onMistake).toHaveBeenCalledTimes(wrong + 1);
    await pick("checkbox", "Looks fine on my screen");
    await expectNoAxeViolations(view.container);
    await press("Check answer");
    await press("Continue");

    // Starts as guide, remove, announce, together
    await press("Check answer");
    expect(view.onMistake).toHaveBeenCalledTimes(wrong + 2);
    await press("Move up: Announce the change");
    await press("Move up: Announce the change");
    await press(/^Move up: Support old and new/);
    await press(/^Move up: Support old and new/);
    await press("Check answer");
    await press("Continue");
    return view.onComplete;
  }

  it.each([
    [0, 3],
    [1, 2],
    [2, 1],
  ])(
    "gives stars for first tries only: %i missed is %i",
    { timeout: 20_000 },
    async (wrong, stars) => {
      const onComplete = await play(wrong);
      expect(onComplete).toHaveBeenCalledExactlyOnceWith({ stars });
    },
  );
});
