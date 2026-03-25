import { Stack } from "expo-router";

const isStorybookEnabled = process.env.EXPO_PUBLIC_ENABLE_STORYBOOK === "true";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {isStorybookEnabled && (
        <Stack.Screen name="storybook" options={{ headerShown: false }} />
      )}
    </Stack>
  );
}
