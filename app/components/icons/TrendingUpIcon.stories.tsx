import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { TrendingUpIcon } from "./TrendingUpIcon";

const meta = {
  title: "Icons/TrendingUpIcon",
  component: TrendingUpIcon,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof TrendingUpIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 28,
    color: "#7ED321",
  },
};

export const Purple: Story = {
  args: {
    size: 48,
    color: "#A855F7",
  },
};

