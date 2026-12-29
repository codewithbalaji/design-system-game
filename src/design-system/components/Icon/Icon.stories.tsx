import type { Meta, StoryObj } from "@storybook/react-vite";
import { Lock, Puzzle } from "lucide-react";
import { Icon } from "./Icon";

const meta = {
  title: "Display/Icon",
  component: Icon,
  args: { icon: Puzzle },
} satisfies Meta<typeof Icon>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Decorative: Story = {};

export const WithLabel: Story = { args: { icon: Lock, label: "Locked" } };

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "var(--ds-space-4)" }}>
      <Icon {...args} size={16} />
      <Icon {...args} size={20} />
      <Icon {...args} size={24} />
    </div>
  ),
};
