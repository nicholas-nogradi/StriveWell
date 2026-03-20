import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Svg, { Path, Polyline } from "react-native-svg";
import { FlameIcon, HeartIcon, TrendingUpIcon } from "../icons";
import type { Category } from "./types";

function ZapIcon({
  size = 20,
  color = "#fff",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      stroke={color}
      strokeWidth={1}
    >
      <Polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </Svg>
  );
}

function DumbbellIcon({
  size = 20,
  color = "#fff",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M6 5v14M18 5v14M3 8h3M18 8h3M3 16h3M18 16h3M6 10h12" />
    </Svg>
  );
}

export function CategoryButton({
  category,
  selected,
  onPress,
}: {
  category: Category;
  selected: boolean;
  onPress: () => void;
}) {
  const iconColor = selected ? "#fff" : category.color;
  const iconMap: Record<Category["iconType"], React.ReactNode> = {
    zap: <ZapIcon size={18} color={iconColor} />,
    flame: <FlameIcon size={18} color={iconColor} />,
    dumbbell: <DumbbellIcon size={18} color={iconColor} />,
    heart: <HeartIcon size={18} color={iconColor} />,
    trending: <TrendingUpIcon size={18} color={iconColor} />,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.categoryBtn,
        selected
          ? {
              backgroundColor: "#4A90E2",
              shadowColor: "#4A90E2",
              shadowOpacity: 0.35,
              shadowRadius: 8,
              elevation: 4,
            }
          : { backgroundColor: "#fff" },
      ]}
    >
      <View>{iconMap[category.iconType]}</View>
      <Text
        style={[
          styles.categoryText,
          { color: selected ? "#fff" : "#374151" },
        ]}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
    marginRight: 10,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
});

