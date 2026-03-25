import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { UsersIcon } from "./UsersIcon";

const meta = {
  title: "Icons/UsersIcon",
  component: UsersIcon,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Story />
      </View>
    ),
  ],
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof UsersIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 28,
    color: "#7ED321",
  },
};

export const Large: Story = {
  args: {
    size: 48,
    color: "#22C55E",
  },
};

