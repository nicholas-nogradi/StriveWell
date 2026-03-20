import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { Workout } from "./types";

export function DifficultyBadge({
  difficulty,
}: {
  difficulty: Workout["difficulty"];
}) {
  const config: Record<
    Workout["difficulty"],
    { color: string; bg: string }
  > = {
    Beginner: { color: "#7ED321", bg: "rgba(126,211,33,0.12)" },
    Intermediate: { color: "#F5A623", bg: "rgba(245,166,35,0.12)" },
    Advanced: { color: "#4A90E2", bg: "rgba(74,144,226,0.12)" },
  };

  const { color, bg } = config[difficulty];

  return (
    <View style={[styles.difficultyBadge, { backgroundColor: bg }]}>
      <Text style={[styles.difficultyText, { color }]}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  difficultyBadge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  difficultyText: {
    fontSize: 13,
    fontWeight: "600",
  },
});

