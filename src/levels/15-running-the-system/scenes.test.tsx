import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LiveRegion } from "@/game/components/LiveRegion";
import type { SceneProps } from "@/game/types";
import { expectNoAxeViolations } from "@/test/axe";
import { fixText, MONTHS, reviewText, struggleText } from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual } = scenes;
const user = userEvent.setup();
const press = (name: string) =>
  user.click(screen.getByRole("button", { name }));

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

/** Picks the option at this place in the content for every month. */
async function play(places: number[]) {
  for (const [month, place] of places.entries()) {
    const option = MONTHS[month]?.options[place];
    if (!option) throw new Error("No such option");
    await user.click(screen.getByRole("radio", { name: option.label }));
    await press(fixText.decide);
    expect(screen.getByText(option.reason)).toBeVisible();
    expect(
      screen.getByRole("heading", { name: fixText.happened(month + 1) }),
    ).toHaveFocus();
    await press(month === 5 ? fixText.toReview : fixText.next);
  }
}

it("announces the system to little effect", async () => {
  const { container, onComplete } = show(Struggle);
  await press(struggleText.announce);
  expect(screen.getByText(struggleText.result)).toBeVisible();
  await expectNoAxeViolations(container);
  await press(struggleText.continue);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("has an accessible concept picture", async () => {
  const { container } = render(<ConceptVisual />);
  await expectNoAxeViolations(container);
});

describe("the six months", { timeout: 15_000 }, () => {
  it("shows both meters after each choice", async () => {
    show(Fix);
    await play([1]);
    expect(screen.getByRole("meter", { name: "Adoption" })).toHaveAttribute(
      "aria-valuenow",
      "20",
    );
    expect(screen.getByRole("meter", { name: "Trust" })).toHaveAttribute(
      "aria-valuenow",
      "50",
    );
    expect(
      screen.getByRole("heading", { name: fixText.month(2) }),
    ).toHaveFocus();
  });

  it("ends the best path with 3 stars and nothing to change", async () => {
    const { container, onMistake, onComplete } = show(Fix);
    await play([1, 1, 1, 1, 1, 1]);
    const table = screen.getByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(8);
    expect(within(table).getByRole("row", { name: "6 60 100" })).toBeVisible();
    expect(screen.queryByText(reviewText.suggestTitle)).toBeNull();
    await expectNoAxeViolations(container);
    // Finishing comes after the last teaching card, so nobody skips it unseen.
    const lastCard = screen.getByText(reviewText.cards[2]?.title ?? "");
    expect(
      lastCard.compareDocumentPosition(
        screen.getByRole("button", { name: reviewText.finish }),
      ),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    await press(reviewText.finish);
    expect(onComplete).toHaveBeenCalledExactlyOnceWith({ stars: 3 });
    expect(onMistake).not.toHaveBeenCalled();
  });

  it("suggests what to change, then lets the player start over", async () => {
    const { onMistake, onComplete } = show(Fix);
    await play([0, 0, 0, 0, 0, 2]);
    expect(
      screen.getByText(
        reviewText.suggest(
          5,
          "Ship it quietly as a minor release",
          "Major release with a migration guide",
        ),
      ),
    ).toBeVisible();
    await press(reviewText.again);
    expect(onComplete).not.toHaveBeenCalled();
    expect(
      screen.getByRole("heading", { name: fixText.month(1) }),
    ).toHaveFocus();
    expect(screen.getByRole("meter", { name: "Trust" })).toHaveAttribute(
      "aria-valuenow",
      "40",
    );
    // Adoption 50, Trust 70
    await play([1, 1, 1, 0, 1, 2]);
    await press(reviewText.finish);
    expect(onComplete).toHaveBeenCalledExactlyOnceWith({ stars: 2 });
    expect(onMistake).not.toHaveBeenCalled();
  });
});
