import type { Meta, StoryObj } from "@storybook/react-vite";
import { SCREEN_NAMES, type PlankScreen } from "./data";
import { PlankPreview } from "./PlankPreview";

const allLevels = Array.from({ length: 15 }, (_, index) => index + 1);
const screens = Object.keys(SCREEN_NAMES) as PlankScreen[];

const meta = {
  title: "Plank/PlankPreview",
  component: PlankPreview,
  args: { completedLevels: [] },
  argTypes: {
    screen: { control: "select", options: screens },
    theme: { control: "inline-radio", options: ["light", "dark"] },
  },
} satisfies Meta<typeof PlankPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Untouched: Story = {};

export const AfterLevels1To3: Story = {
  args: { completedLevels: [1, 2, 3] },
};

export const AllLevels: Story = { args: { completedLevels: allLevels } };

export const DarkUntouched: Story = { args: { theme: "dark" } };

export const DarkAllLevels: Story = {
  args: { completedLevels: allLevels, theme: "dark" },
};

export const AllScreensUntouched: Story = {
  render: (args) => (
    <>
      {screens.map((screen) => (
        <PlankPreview key={screen} {...args} screen={screen} />
      ))}
    </>
  ),
};

export const AllScreensFixed: Story = {
  ...AllScreensUntouched,
  args: { completedLevels: allLevels },
};
