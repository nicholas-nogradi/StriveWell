import React from "react";
import Svg, { Path } from "react-native-svg";

export function PlayIcon({
  size = 20,
  color = "#fff",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M5 3l14 9-14 9V3z" fill={color} />
    </Svg>
  );
}

