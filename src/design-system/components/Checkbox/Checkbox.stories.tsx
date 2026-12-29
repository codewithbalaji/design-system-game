import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Inputs/Checkbox",
  component: Checkbox,
  args: {
    label: "Guidelines",
    checked: false,
    onCheckedChange: () => {},
  },
  render: function Controlled(args) {
    const [checked, setChecked] = useState(args.checked);
    return (
      <Checkbox {...args} checked={checked} onCheckedChange={setChecked} />
    );
  },
} satisfies Meta<typeof Checkbox>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {};

export const Checked: Story = { args: { checked: true } };

export const WithDescription: Story = {
  args: { description: "The rules for using the parts" },
};

export const Disabled: Story = { args: { disabled: true } };

export const DisabledChecked: Story = {
  args: { disabled: true, checked: true },
};
