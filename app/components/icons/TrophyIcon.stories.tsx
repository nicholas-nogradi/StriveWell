import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { TrophyIcon } from "./TrophyIcon";

const meta = {
  title: "Icons/TrophyIcon",
  component: TrophyIcon,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof TrophyIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 24,
    color: "#F5A623",
  },
};

export const Large: Story = {
  args: {
    size: 48,
    color: "#FBBF24",
  },
};

