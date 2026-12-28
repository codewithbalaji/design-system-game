import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { X } from "lucide-react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { IconButton } from "./IconButton";

it("has a name and works with mouse and keyboard", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  const { container } = render(
    <IconButton label="Close" icon={X} onClick={onClick} />,
  );
  const button = screen.getByRole("button", { name: "Close" });
  expect(button).toHaveAttribute("type", "button");
  await user.click(button);
  await user.keyboard("{Enter}");
  expect(onClick).toHaveBeenCalledTimes(2);
  await expectNoAxeViolations(container);
});

it("does nothing when disabled", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(<IconButton label="Close" icon={X} disabled onClick={onClick} />);
  await user.click(screen.getByRole("button"));
  expect(onClick).not.toHaveBeenCalled();
});
