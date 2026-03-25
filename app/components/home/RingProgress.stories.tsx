import type { Meta, StoryObj } from "@storybook/react-native";

import { View } from "react-native";
import { RingProgress } from "./RingProgress";

const meta = {
  title: "Components/RingProgress",
  component: RingProgress,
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
} satisfies Meta<typeof RingProgress>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    progress: 65,
    color: "#F5A623",
    size: 64,
  },
};
