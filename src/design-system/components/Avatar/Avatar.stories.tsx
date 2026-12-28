import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "Display/Avatar",
  component: Avatar,
  args: { name: "Mira" },
} satisfies Meta<typeof Avatar>;
export default meta;

type Story = StoryObj<typeof meta>;

const row = {
  display: "flex",
  alignItems: "center",
  gap: "var(--ds-space-3)",
} as const;

export const NextToName: Story = {
  render: (args) => (
    <div style={row}>
      <Avatar {...args} />
      <strong>{args.name}</strong>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Avatar name="Isha" size="sm" />
      <Avatar name="Isha" size="md" />
      <Avatar name="Isha" size="lg" />
      <Avatar name="Sam Field" size="lg" />
    </div>
  ),
};

export const Standalone: Story = { args: { decorative: false } };
