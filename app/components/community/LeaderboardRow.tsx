import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { TrophyIcon } from "../icons";
import type { LeaderboardUser } from "./types";

export function LeaderboardRow({ user }: { user: LeaderboardUser }) {
  const isYou = user.name === "You";
  const medals = ["🥇", "🥈", "🥉"];
  const medal = medals[user.rank - 1];

  return (
    <View
      style={[styles.leaderboardRow, isYou && styles.leaderboardRowHighlight]}
    >
      <View style={styles.leaderboardLeft}>
        <View
          style={[
            styles.medalBadge,
            user.rank === 1 && { backgroundColor: "#F5A623" },
            user.rank === 2 && { backgroundColor: "#9CA3AF" },
            user.rank === 3 && { backgroundColor: "#CD7F32" },
          ]}
        >
          <Text style={styles.medalText}>{medal || user.rank}</Text>
        </View>
        <Image source={{ uri: user.avatar }} style={styles.leaderboardAvatar} />
        <Text style={styles.leaderboardName}>{user.name}</Text>
      </View>

      <View style={styles.leaderboardPoints}>
        <TrophyIcon size={14} color="#F5A623" />
        <Text style={styles.leaderboardPointsText}>
          {user.points.toLocaleString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  leaderboardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 12,
  },
  leaderboardRowHighlight: {
    backgroundColor: "rgba(74,144,226,0.08)",
  },
  leaderboardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  medalBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  medalText: {
    fontSize: 16,
  },
  leaderboardAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  leaderboardName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  leaderboardPoints: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  leaderboardPointsText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginLeft: 4,
  },
});

