import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { LeaderboardRow } from "./LeaderboardRow";
import { LeaderboardUser } from "./types";

const meta = {
  title: "Components/LeaderboardRow",
  component: LeaderboardRow,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: "flex-start" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof LeaderboardRow>;

export default meta;

type Story = StoryObj<typeof meta>;

const leaderboard: LeaderboardUser[] = [
  {
    rank: 1,
    name: "Jessica Lee",
    points: 2450,
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
  },
];

export const Default: Story = {
  args: {
    user: leaderboard[0],
  },
};
