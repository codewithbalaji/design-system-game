import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Button } from "../Button/Button";
import { Modal } from "./Modal";

function Example({ description }: { description?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Reset progress</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Reset?"
        description={description}
        footer={<Button onClick={() => setOpen(false)}>Keep</Button>}
      />
    </>
  );
}

it("keeps focus inside and gives it back after Escape", async () => {
  const user = userEvent.setup();
  render(<Example description="Your stars will be deleted." />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await user.tab();
  await user.keyboard("{Enter}");

  const dialog = screen.getByRole("dialog", { name: "Reset?" });
  expect(dialog).toHaveAccessibleDescription("Your stars will be deleted.");
  await expectNoAxeViolations(document.body);
  for (let press = 0; press < 4; press++) {
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await user.tab();
  }

  await user.keyboard("{Escape}");
  expect(dialog).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Reset progress" })).toHaveFocus();
});

it.each(["Close", "Keep"])("closes with the %s button", async (name) => {
  const user = userEvent.setup();
  render(<Example />);
  await user.click(screen.getByRole("button", { name: "Reset progress" }));
  expect(screen.getByRole("dialog")).not.toHaveAttribute("aria-describedby");
  await user.click(screen.getByRole("button", { name }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Reset progress" })).toHaveFocus();
});
