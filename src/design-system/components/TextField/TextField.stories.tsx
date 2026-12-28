import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextField } from "./TextField";

const meta = {
  title: "Inputs/TextField",
  component: TextField,
  args: { label: "Email", value: "", onValueChange: () => {} },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    return <TextField {...args} value={value} onValueChange={setValue} />;
  },
} satisfies Meta<typeof TextField>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = {
  args: { type: "email", value: "maya@example.com" },
};

export const WithDescription: Story = {
  args: { description: "We only use it to send your receipt" },
};

export const WithError: Story = {
  args: {
    type: "email",
    value: "maya@",
    description: "We only use it to send your receipt",
    error: "Enter an email address like name@example.com",
  },
};

export const Disabled: Story = {
  args: { value: "maya@example.com", disabled: true },
};
