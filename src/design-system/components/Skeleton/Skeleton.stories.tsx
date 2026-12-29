import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "Display/Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Text: Story = { args: { width: "60%" } };

export const Block: Story = { args: { shape: "block", height: "8rem" } };

export const Circle: Story = { args: { shape: "circle" } };

export const ListItem: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "var(--ds-space-3)" }}>
      <Skeleton shape="circle" />
      <div style={{ flex: 1 }}>
        <Skeleton width="40%" />
        <Skeleton width="80%" />
      </div>
    </div>
  ),
};
