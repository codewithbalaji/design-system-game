import { render, screen as page } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { PROJECTS, SCREEN_NAMES, UI, type PlankScreen } from "./data";
import { Plank } from "./Plank";
import { PlankPreview } from "./PlankPreview";

const allLevels = Array.from({ length: 15 }, (_, index) => index + 1);
const screens = Object.keys(SCREEN_NAMES) as PlankScreen[];
const looks: [name: string, levels: number[]][] = [
  ["untouched", []],
  ["after levels 1 to 3", [1, 2, 3]],
  ["finished", allLevels],
];

const texts = (container: HTMLElement, selector: string) =>
  [...container.querySelectorAll(selector)].map((el) => el.textContent.trim());

describe("PlankPreview", () => {
  describe.each(screens)("%s screen", (screen) => {
    it.each(looks)("has no axe violations when %s", async (_, levels) => {
      const { container } = render(
        <main>
          <h1>Page</h1>
          <PlankPreview completedLevels={levels} screen={screen} />
        </main>,
      );
      await expectNoAxeViolations(container);
    });

    it("keeps its controls and headings out of reach", () => {
      const { container } = render(
        <PlankPreview completedLevels={[]} screen={screen} />,
      );
      const simulation = container.querySelector("[data-simulation]");
      expect(simulation).toHaveClass("plank");
      expect(simulation).toHaveAttribute("inert");
      expect(simulation).toHaveAttribute("aria-hidden", "true");

      const reachable = [
        ...container.querySelectorAll("a, button, input, select, [tabindex]"),
      ].filter((el) => !el.closest("[inert]"));
      expect(reachable).toEqual([]);
      expect(page.queryByRole("heading")).not.toBeInTheDocument();
      expect(page.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  it("shows all projects", () => {
    const { container } = render(<PlankPreview completedLevels={[]} />);
    expect(texts(container, "h4")).toEqual(PROJECTS.map(({ name }) => name));
  });

  it("starts with mismatched button labels and shapes, and level 1 fixes both", () => {
    const openButtons = (container: HTMLElement) => [
      ...container.querySelectorAll("li button:first-child"),
    ];
    const summary = (container: HTMLElement) => ({
      labels: new Set(openButtons(container).map((el) => el.textContent)).size,
      styles: new Set(openButtons(container).map((el) => el.className)).size,
    });

    const { container, rerender } = render(
      <PlankPreview completedLevels={[]} />,
    );
    expect(summary(container)).toEqual({ labels: 4, styles: 4 });
    rerender(<PlankPreview completedLevels={[1]} />);
    expect(summary(container)).toEqual({ labels: 1, styles: 1 });
  });

  it("stops asking people to dismiss a confirmation after level 3", () => {
    const { container, rerender } = render(
      <PlankPreview completedLevels={[1, 2]} />,
    );
    expect(texts(container, "button")).toContain(UI.app.dismiss);
    rerender(<PlankPreview completedLevels={[1, 2, 3]} />);
    expect(texts(container, "button")).not.toContain(UI.app.dismiss);
    expect(container).toHaveTextContent(UI.projects.copied);
  });

  it("says that a project is late in words after level 10", () => {
    const { container, rerender } = render(
      <PlankPreview completedLevels={[9]} />,
    );
    const lateCard = () => container.querySelectorAll("li:has(h4)")[1];
    expect(lateCard()).not.toHaveTextContent("Late");
    rerender(<PlankPreview completedLevels={[9, 10]} />);
    expect(lateCard()).toHaveTextContent("Late");
  });

  it("disables Pay while a payment is running after level 13", () => {
    const { container, rerender } = render(
      <PlankPreview completedLevels={[]} screen="checkout" />,
    );
    expect(container.querySelector("button:disabled")).toBeNull();
    rerender(<PlankPreview completedLevels={[13]} screen="checkout" />);
    expect(container.querySelector("button:disabled")).toHaveTextContent(
      UI.checkout.paying,
    );
  });

  it("describes each look in different words", () => {
    const { container, rerender } = render(
      <PlankPreview completedLevels={[]} />,
    );
    const caption = () => container.querySelector("figcaption")?.textContent;
    const captions = looks.map(([, levels]) => {
      rerender(<PlankPreview completedLevels={levels} />);
      return caption();
    });
    expect(new Set(captions).size).toBe(looks.length);
    expect(
      page.getByRole("figure", { name: "Simulation: Plank, Projects list" }),
    ).toBeInTheDocument();

    rerender(<PlankPreview completedLevels={[]} description="Before" />);
    expect(caption()).toBe("Before");
  });
});

describe("Plank", () => {
  it("is light unless told otherwise, and stays interactive", () => {
    const { rerender } = render(
      <Plank className="extra">
        <button type="button">Save</button>
      </Plank>,
    );
    const container = page.getByRole("button", { name: "Save" }).parentElement;
    expect(container).toHaveClass("plank", "extra");
    expect(container).toHaveAttribute("data-theme", "light");
    rerender(<Plank theme="dark" data-testid="plank" />);
    expect(page.getByTestId("plank")).toHaveAttribute("data-theme", "dark");
  });
});
