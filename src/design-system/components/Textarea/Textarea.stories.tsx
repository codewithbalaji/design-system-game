import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Textarea } from "./Textarea";

const meta = {
  title: "Inputs/Textarea",
  component: Textarea,
  args: { label: "Note", value: "", onValueChange: () => {} },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    return <Textarea {...args} value={value} onValueChange={setValue} />;
  },
} satisfies Meta<typeof Textarea>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = {
  args: { value: "Buy soil.\nWater the fern on Friday." },
};

export const WithError: Story = {
  args: {
    description: "Up to 200 characters",
    error: "Write at least one word",
  },
};

export const Disabled: Story = {
  args: { value: "Buy soil.", disabled: true },
};
