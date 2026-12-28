import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";

const meta = {
  title: "Display/Card",
  component: Card,
  args: {
    children: (
      <>
        <h2>Takeaway</h2>
        <p>Name a decision once, then use the name everywhere.</p>
      </>
    ),
  },
} satisfies Meta<typeof Card>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Large: Story = { args: { padding: "lg" } };

export const AsList: Story = {
  render: () => (
    <ul role="list" style={{ display: "grid", gap: "var(--ds-space-3)" }}>
      <Card as="li">Tokens</Card>
      <Card as="li">Components</Card>
    </ul>
  ),
};
