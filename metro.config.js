// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");
const {
  withStorybook,
} = require("@storybook/react-native/metro/withStorybook");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const isStorybookEnabled = process.env.EXPO_PUBLIC_ENABLE_STORYBOOK === "true";

module.exports = withStorybook(config, {
  enabled: isStorybookEnabled,
});
