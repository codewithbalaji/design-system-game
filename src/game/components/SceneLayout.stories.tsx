import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/design-system/components";
import { PlankPreview } from "@/plank/PlankPreview";
import { SceneLayout } from "./SceneLayout";

const meta = {
  title: "Game/SceneLayout",
  component: SceneLayout,
  args: {
    instructions: <p>Choose how to change every screen.</p>,
    scene: <PlankPreview completedLevels={[]} />,
    controls: <Button variant="primary">Check</Button>,
  },
} satisfies Meta<typeof SceneLayout>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
