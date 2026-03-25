import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { HeartIcon } from "./HeartIcon";

const meta = {
  title: "Icons/HeartIcon",
  component: HeartIcon,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof HeartIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  args: {
    size: 24,
    color: "#EF4444",
    filled: true,
  },
};

export const Outlined: Story = {
  args: {
    size: 24,
    color: "#EF4444",
    filled: false,
  },
};

