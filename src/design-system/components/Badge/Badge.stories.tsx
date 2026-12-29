import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, Lock, TriangleAlert } from "lucide-react";
import { Badge } from "./Badge";

const meta = {
  title: "Display/Badge",
  component: Badge,
  args: { children: "5 min" },
} satisfies Meta<typeof Badge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Tones: Story = {
  render: () => (
    <div
      style={{ display: "flex", flexWrap: "wrap", gap: "var(--ds-space-2)" }}
    >
      <Badge icon={Lock}>Locked</Badge>
      <Badge tone="success" icon={Check}>
        Done
      </Badge>
      <Badge tone="warning" icon={TriangleAlert}>
        Hint used
      </Badge>
      <Badge tone="accent">Up next</Badge>
    </div>
  ),
};
