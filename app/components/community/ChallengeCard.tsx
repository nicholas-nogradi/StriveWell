import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FlameIcon, TrendingUpIcon, UsersIcon } from "../icons";
import type { Challenge } from "./types";

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const iconMap = {
    trending: <TrendingUpIcon size={20} color={challenge.color} />,
    flame: <FlameIcon size={20} color={challenge.color} />,
    users: <UsersIcon size={20} color={challenge.color} />,
  };

  const bgColor = challenge.color + "22";

  return (
    <View style={[styles.challengeCard, { width: 260 }]}>
      <View style={styles.challengeCardTop}>
        <View style={[styles.challengeIconBg, { backgroundColor: bgColor }]}>
          {iconMap[challenge.iconType]}
        </View>
        <Text style={styles.challengeDaysLeft}>{challenge.daysLeft} days left</Text>
      </View>

      <Text style={styles.challengeName}>{challenge.name}</Text>

      <View style={styles.challengeParticipants}>
        <UsersIcon size={14} color="#9CA3AF" />
        <Text style={styles.challengeParticipantsText}>
          {challenge.participants.toLocaleString()} participants
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.joinButton, { backgroundColor: challenge.color }]}
        activeOpacity={0.85}
      >
        <Text style={styles.joinButtonText}>JOIN CHALLENGE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  challengeCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  challengeCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  challengeIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  challengeDaysLeft: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  challengeName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
  },
  challengeParticipants: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 14,
  },
  challengeParticipantsText: {
    fontSize: 13,
    color: "#9CA3AF",
    marginLeft: 5,
  },
  joinButton: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  joinButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
});

