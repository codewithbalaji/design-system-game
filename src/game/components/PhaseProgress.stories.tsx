import type { Meta, StoryObj } from "@storybook/react-vite";
import { PhaseProgress } from "./PhaseProgress";

const meta = {
  title: "Game/PhaseProgress",
  component: PhaseProgress,
  args: { phase: "concept" },
} satisfies Meta<typeof PhaseProgress>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Concept: Story = {};
export const Result: Story = { args: { phase: "result" } };
