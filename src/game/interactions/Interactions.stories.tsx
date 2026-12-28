import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { LiveRegion } from "@/game/components/LiveRegion";
import {
  ChooseOne,
  MatchPairs,
  OrderSteps,
  Parts,
  PickMany,
  ScaleSlider,
  SortIntoGroups,
} from ".";

const targets = [
  { value: "tokens", label: "Tokens", description: "Named values" },
  { value: "components", label: "Components", description: "Reusable parts" },
  { value: "guidelines", label: "Guidelines", description: "Rules for use" },
];

const items = [
  { id: "blue", label: "The brand blue", detail: "Used on 3 screens" },
  { id: "gap", label: "16px between cards" },
  { id: "card", label: "The task card" },
  { id: "rule", label: "One main button per screen" },
];

const answers: Record<string, string> = {
  blue: "tokens",
  gap: "tokens",
  card: "components",
  rule: "guidelines",
};

const checkPair = (item: string, target: string) =>
  answers[item] === target
    ? { correct: true, text: "Now every screen gets it from the same place." }
    : {
        correct: false,
        text: "The team looks for it there, can't find it and makes a new one.",
      };

const noop = () => {};

const meta = {
  title: "Game/Interactions",
  decorators: [
    (Story) => (
      <LiveRegion>
        <div style={{ maxInlineSize: "28rem" }}>
          <Story />
        </div>
      </LiveRegion>
    ),
  ],
} satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

const chooseOne = (onSolved: () => void) => (
  <ChooseOne
    legend="What tells Maya when to use the pink button?"
    options={targets}
    check={(value) => checkPair("rule", value)}
    onMistake={noop}
    onSolved={onSolved}
  />
);

export const ChoosingOne: Story = { render: () => chooseOne(noop) };

export const PickingMany: Story = {
  render: () => (
    <PickMany
      legend="Which parts can code reuse?"
      options={targets}
      check={(values) =>
        values.join() === "tokens,components"
          ? { correct: true, text: "Both live in code." }
          : { correct: false, text: "Rules are for people, not for code." }
      }
      onMistake={noop}
      onSolved={noop}
    />
  ),
};

export const MatchingPairs: Story = {
  render: () => (
    <MatchPairs
      legend="Where does it belong?"
      items={items}
      targets={targets}
      check={checkPair}
      onMistake={noop}
      onSolved={noop}
    />
  ),
};

export const SortingIntoGroups: Story = {
  render: () => (
    <SortIntoGroups
      legend="Sort what Plank already has"
      items={items}
      groups={targets}
      check={checkPair}
      onMistake={noop}
      onSolved={noop}
    />
  ),
};

export const OrderingSteps: Story = {
  render: () => (
    <OrderSteps
      legend="Put the steps in order"
      steps={[
        { id: "build", label: "Build the first components" },
        { id: "audit", label: "Collect what exists", detail: "The audit" },
        { id: "release", label: "Release and support it" },
        { id: "tokens", label: "Name the shared values" },
      ]}
      check={(ids) =>
        ids.join() === "audit,tokens,build,release"
          ? { correct: true, text: "Each step gives the next what it needs." }
          : {
              correct: false,
              text: "The team builds buttons before it knows which colors to use.",
            }
      }
      onMistake={noop}
      onSolved={noop}
    />
  ),
};

export const Sliding: Story = {
  render: function Sliding() {
    const [free, setFree] = useState(13);
    const [scaled, setScaled] = useState(16);
    return (
      <>
        <ScaleSlider
          label="Any value"
          unit="px"
          max={64}
          value={free}
          onValueChange={setFree}
        />
        <ScaleSlider
          label="Values from the scale"
          unit="px"
          scale={[4, 8, 16, 32, 64]}
          value={scaled}
          onValueChange={setScaled}
        />
      </>
    );
  },
};

export const InParts: Story = {
  render: () => (
    <Parts
      parts={[
        { id: "a", title: "Find the rule", render: chooseOne },
        { id: "b", title: "Find it again", render: chooseOne },
      ]}
      onComplete={noop}
    />
  ),
};
