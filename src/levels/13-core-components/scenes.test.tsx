import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { LiveRegion } from "@/game/components/LiveRegion";
import { expectNoAxeViolations } from "@/test/axe";
import { controlsText, modalText, payText, struggleText } from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual } = scenes;
const user = userEvent.setup();
const press = (name: string | RegExp) =>
  user.click(screen.getByRole("button", { name }));

function show(Scene: typeof Fix) {
  const onMistake = vi.fn<() => void>();
  const onComplete = vi.fn<() => void>();
  const view = render(
    <LiveRegion>
      <Scene onMistake={onMistake} onComplete={onComplete} />
    </LiveRegion>,
  );
  return { ...view, onMistake, onComplete };
}

it("can be paid twice with the two keys, without losing real focus", async () => {
  const { container, onComplete } = show(Struggle);
  await expectNoAxeViolations(container);
  const region = screen.getByRole("region", { name: struggleText.region });
  const giveUp = screen.getByRole("button", { name: struggleText.giveUp });
  expect(region).not.toContainElement(giveUp);

  const tab = screen.getByRole("button", { name: struggleText.next });
  for (let i = 0; i < 8; i++) await user.click(tab);
  expect(tab).toHaveFocus();
  await press(struggleText.press);
  expect(within(region).getByText(struggleText.paidOnce)).toBeVisible();
  await press(struggleText.press);
  expect(within(region).getByText(struggleText.paidTwice)).toBeVisible();

  const next = screen.getByRole("button", { name: struggleText.continue });
  expect(next).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(onComplete).toHaveBeenCalledOnce();
});

it("can be given up at once", async () => {
  const { onComplete } = show(Struggle);
  await press(struggleText.giveUp);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("shows every state in the concept", async () => {
  const { container } = render(<ConceptVisual />);
  await expectNoAxeViolations(container);
});

it(
  "plays the fix to the end and counts mistakes",
  { timeout: 20_000 },
  async () => {
    const { container, onMistake, onComplete } = show(Fix);

    // Part A, first without the outline
    await user.click(screen.getByRole("checkbox", { name: "Loading state" }));
    await user.click(
      screen.getByRole("checkbox", { name: "Disabled while loading" }),
    );
    await press("Check answer");
    expect(onMistake).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("checkbox", { name: "Focus outline" }));
    await press("Check answer");
    await press("Continue");

    // Two quick presses, one payment
    await user.dblClick(screen.getByRole("button", { name: "Pay 9 credits" }));
    expect(
      screen.getByText(payText.ignored(2), { selector: "li" }),
    ).toBeVisible();
    await expectNoAxeViolations(container);
    expect(
      await screen.findByText(payText.done, {}, { timeout: 4000 }),
    ).toBeVisible();
    expect(screen.getByText(payText.server)).toBeVisible();
    await press("Continue");

    // Part B, with one wrong control
    for (let i = 0; i < 6; i++) {
      const need = controlsText.needs.find(({ label }) =>
        screen.queryByRole("group", { name: `${i + 1} of 6: ${label}` }),
      );
      if (!need) throw new Error("No need on screen");
      const answer = controlsText.answers[need.id];
      if (i === 0) {
        const wrong = controlsText.controls.find((c) => c.value !== answer);
        await user.click(
          screen.getByRole("radio", { name: wrong?.label ?? "" }),
        );
        await press("Check answer");
        expect(onMistake).toHaveBeenCalledTimes(2);
      }
      const right = controlsText.controls.find((c) => c.value === answer);
      await user.click(screen.getByRole("radio", { name: right?.label ?? "" }));
      await press("Check answer");
      await press("Continue");
    }

    // Part C: starts as Esc, in, return, inside
    await press("Check answer");
    expect(onMistake).toHaveBeenCalledTimes(3);
    expect(screen.getByText(modalText.captions[0])).toBeVisible();
    await press("Move down: Esc closes it");
    await press("Move up: Focus stays inside");
    await press("Move up: Focus stays inside");
    await expectNoAxeViolations(container);
    await press("Check answer");
    await press("Continue");

    // Part D
    await user.click(screen.getByRole("radio", { name: "Two switches" }));
    await press("Check answer");
    expect(onMistake).toHaveBeenCalledTimes(4);
    await user.click(screen.getByRole("radio", { name: "One choice" }));
    await press("Check answer");
    expect(onComplete).not.toHaveBeenCalled();
    await press("Continue");
    expect(onComplete).toHaveBeenCalledOnce();
    expect(onMistake).toHaveBeenCalledTimes(4);
  },
);

it(
  "lets one press or the helper button pass the payment test",
  { timeout: 15_000 },
  async () => {
    show(Fix);
    for (const name of [
      "Focus outline",
      "Loading state",
      "Disabled while loading",
    ])
      await user.click(screen.getByRole("checkbox", { name }));
    await press("Check answer");
    await press("Continue");
    await press("Pay 9 credits");
    await user.click(
      await screen.findByRole(
        "button",
        { name: payText.reset },
        { timeout: 4000 },
      ),
    );
    await press(payText.double);
    expect(
      await screen.findByText(payText.done, {}, { timeout: 4000 }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled();
  },
);
