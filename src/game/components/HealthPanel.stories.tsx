import type { Meta, StoryObj } from "@storybook/react-vite";
import { HealthPanel } from "./HealthPanel";

const meta = {
  title: "Game/HealthPanel",
  component: HealthPanel,
  args: { health: { consistency: 52, accessibility: 28, speed: 20 } },
} satisfies Meta<typeof HealthPanel>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Current: Story = {};
export const AfterLevel: Story = {
  args: { previous: { consistency: 20, accessibility: 20, speed: 20 } },
};
