import type { Meta, StoryObj } from "@storybook/react-native";
import { ChallengeCard } from "./ChallengeCard";

import { View } from "react-native";
import type { Challenge } from "./types";

const meta = {
  title: "Components/ChallegeCard",
  component: ChallengeCard,
  decorators: [
    (Story) => (
      <View
        style={{ flex: 1, justifyContent: "center", alignContent: "center" }}
      >
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof ChallengeCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const challenges: Challenge[] = [
  {
    id: 1,
    name: "Run 50K This Month",
    participants: 1247,
    daysLeft: 5,
    iconType: "trending",
    color: "#4A90E2",
  },
];

export const Default: Story = {
  args: {
    challenge: challenges[0],
  },
};
