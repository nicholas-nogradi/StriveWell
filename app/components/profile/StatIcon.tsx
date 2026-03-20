import React from "react";
import Svg, { Circle, Path } from "react-native-svg";
import { HeartIcon, TrendingUpIcon, UsersIcon } from "../icons";
import type { StatItem } from "./types";

function AwardIcon({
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
      <Circle cx="12" cy="8" r="6" />
      <Path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </Svg>
  );
}

export function StatIcon({
  type,
  color,
}: {
  type: StatItem["iconType"];
  color: string;
}) {
  const props = { size: 20, color };

  switch (type) {
    case "trending":
      return <TrendingUpIcon {...props} />;
    case "award":
      return <AwardIcon {...props} />;
    case "users":
      return <UsersIcon {...props} />;
    case "heart":
      return <HeartIcon {...props} />;
  }
}

