import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { PlayIcon } from "./PlayIcon";

const meta = {
  title: "Icons/PlayIcon",
  component: PlayIcon,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof PlayIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 28,
    color: "#2563EB",
  },
};

export const LargeDark: Story = {
  args: {
    size: 48,
    color: "#111827",
  },
};

