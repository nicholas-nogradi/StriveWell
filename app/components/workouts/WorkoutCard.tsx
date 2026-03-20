import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Svg, { Circle, Polyline } from "react-native-svg";
import { FlameIcon, PlayIcon } from "../icons";
import type { Workout } from "./types";
import { DifficultyBadge } from "./DifficultyBadge";

function ClockIcon({
  size = 14,
  color = "rgba(255,255,255,0.9)",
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
      <Circle cx="12" cy="12" r="10" />
      <Polyline points="12 6 12 12 16 14" />
    </Svg>
  );
}

export function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <View style={styles.workoutCard}>
      {/* Image with overlay */}
      <View style={styles.workoutImageWrapper}>
        <Image
          source={{ uri: workout.image }}
          style={styles.workoutImage}
          resizeMode="cover"
        />

        {/* Gradient overlay simulation (no expo-linear-gradient dependency) */}
        <View style={styles.imageOverlay} />

        {/* Title & meta overlay */}
        <View style={styles.imageTextOverlay}>
          <Text style={styles.workoutTitle}>{workout.title}</Text>

          <View style={styles.workoutMeta}>
            <ClockIcon size={14} />
            <Text style={styles.metaText}>{workout.duration} min</Text>
            <Text style={styles.metaDot}>•</Text>
            <FlameIcon size={14} color="rgba(255,255,255,0.9)" />
            <Text style={styles.metaText}>{workout.calories} cal</Text>
          </View>
        </View>

        {/* Play button */}
        <TouchableOpacity style={styles.playButton} activeOpacity={0.85}>
          <PlayIcon size={18} color="#4A90E2" />
        </TouchableOpacity>
      </View>

      {/* Card Footer */}
      <View style={styles.workoutFooter}>
        <DifficultyBadge difficulty={workout.difficulty} />
        <TouchableOpacity style={styles.startButton} activeOpacity={0.85}>
          <Text style={styles.startButtonText}>START</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  workoutCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.09,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  workoutImageWrapper: {
    height: 200,
    position: "relative",
  },
  workoutImage: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  imageTextOverlay: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 64,
  },
  workoutTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 6,
  },
  workoutMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
    marginHorizontal: 3,
  },
  metaDot: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 13,
  },
  playButton: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  workoutFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  startButton: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1.1,
  },
});

