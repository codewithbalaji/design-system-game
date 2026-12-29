import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../Button/Button";
import { Modal } from "./Modal";

const meta = {
  title: "Overlay/Modal",
  component: Modal,
  args: {
    open: true,
    onOpenChange: () => {},
    title: "Reset your progress?",
    description: "All stars will be deleted from this device.",
  },
  render: function Controlled(args) {
    const [open, setOpen] = useState(args.open);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Modal
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={
            args.footer === undefined && (
              <>
                <Button onClick={() => setOpen(false)}>Keep progress</Button>
                <Button variant="danger" onClick={() => setOpen(false)}>
                  Reset
                </Button>
              </>
            )
          }
        />
      </>
    );
  },
} satisfies Meta<typeof Modal>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Confirm: Story = {};

export const Closed: Story = { args: { open: false } };

export const WithoutFooter: Story = {
  args: { title: "Keyboard shortcuts", footer: null },
};

export const LongContent: Story = {
  args: {
    title: "A long title that needs more than one line on a small screen",
    children: Array.from({ length: 20 }, (_, index) => (
      <p key={index}>
        Paragraph {index + 1}. The whole modal scrolls when it does not fit.
      </p>
    )),
  },
};
