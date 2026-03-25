import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { FlameIcon } from "./FlameIcon";

const meta = {
  title: "Icons/FlameIcon",
  component: FlameIcon,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof FlameIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 24,
    color: "#F5A623",
  },
};

export const LargeRed: Story = {
  args: {
    size: 48,
    color: "#EF4444",
  },
};

