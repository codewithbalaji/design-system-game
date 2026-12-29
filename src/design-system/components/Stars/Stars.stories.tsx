import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stars } from "./Stars";

const meta = {
  title: "Display/Stars",
  component: Stars,
  args: { value: 2 },
} satisfies Meta<typeof Stars>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllValues: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--ds-space-3)" }}>
      {([0, 1, 2, 3] as const).map((value) => (
        <div
          key={value}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--ds-space-6)",
          }}
        >
          <Stars value={value} size="sm" />
          <Stars value={value} size="md" />
        </div>
      ))}
    </div>
  ),
};
