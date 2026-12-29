import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";
import { Spinner } from "./Spinner";

const meta = {
  title: "Feedback/Spinner",
  component: Spinner,
  args: { label: "Loading level" },
} satisfies Meta<typeof Spinner>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = { args: { size: 24 } };

export const ReducedMotion: Story = {
  decorators: [
    function WithReducedMotion(Story) {
      useEffect(() => {
        document.documentElement.dataset.reducedMotion = "on";
        return () => {
          delete document.documentElement.dataset.reducedMotion;
        };
      }, []);
      return <Story />;
    },
  ],
};
