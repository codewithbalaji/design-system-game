import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Tabs } from "./Tabs";

const items = [
  { id: "css", label: "CSS", content: <p>Styles</p> },
  { id: "tsx", label: "TSX", content: <p>Markup</p> },
];

it("shows one panel and switches with the arrow keys", async () => {
  const user = userEvent.setup();
  const { container } = render(<Tabs label="Code" items={items} />);
  expect(screen.getByRole("tablist", { name: "Code" })).toBeInTheDocument();
  expect(screen.getByRole("tabpanel", { name: "CSS" })).toHaveTextContent(
    "Styles",
  );
  await user.tab();
  expect(screen.getByRole("tab", { name: "CSS" })).toHaveFocus();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "TSX" })).toHaveFocus();
  expect(screen.getByRole("tabpanel", { name: "TSX" })).toHaveTextContent(
    "Markup",
  );
  expect(screen.queryByText("Styles")).not.toBeInTheDocument();
  await expectNoAxeViolations(container);
});

it("opens the default tab, and renders nothing without tabs", () => {
  const { container, unmount } = render(
    <Tabs label="Code" items={items} defaultValue="tsx" />,
  );
  expect(container).toHaveTextContent("Markup");
  unmount();
  const empty = render(<Tabs label="Code" items={[]} />);
  expect(empty.container).toBeEmptyDOMElement();
});
