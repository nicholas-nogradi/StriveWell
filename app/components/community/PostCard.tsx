import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { HeartIcon, TrophyIcon } from "../icons";
import type { Post } from "./types";

function MessageCircleIcon({
  size = 20,
  color = "#9CA3AF",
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
      <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </Svg>
  );
}

function Share2Icon({
  size = 20,
  color = "#9CA3AF",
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
      <Circle cx="18" cy="5" r="3" />
      <Circle cx="6" cy="12" r="3" />
      <Circle cx="18" cy="19" r="3" />
      <Line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <Line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </Svg>
  );
}

export function PostCard({
  post,
  liked,
  onToggleLike,
}: {
  post: Post;
  liked: boolean;
  onToggleLike: () => void;
}) {
  return (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
        <View>
          <View style={styles.postUserRow}>
            <Text style={styles.postUserName}>{post.user.name}</Text>
            <Text style={styles.postBadge}>{post.user.badge}</Text>
          </View>
          <Text style={styles.postTime}>{post.time}</Text>
        </View>
      </View>

      {/* Content */}
      <Text style={styles.postContent}>{post.content}</Text>

      {/* Achievement */}
      {post.achievement && (
        <View style={styles.achievementBadge}>
          <TrophyIcon size={14} color="#F5A623" />
          <Text style={styles.achievementText}>{post.achievement}</Text>
        </View>
      )}

      {/* Image */}
      {post.image && (
        <Image
          source={{ uri: post.image }}
          style={styles.postImage}
          resizeMode="cover"
        />
      )}

      {/* Stats */}
      {post.stats && (
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>{post.stats.distance}</Text>
          </View>
          <View style={[styles.statItem, styles.statBorder]}>
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>{post.stats.time}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Calories</Text>
            <Text style={styles.statValue}>{post.stats.calories}</Text>
          </View>
        </View>
      )}

      {/* Actions */}
      <View style={styles.postActions}>
        <View style={styles.postActionsLeft}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onToggleLike}
            activeOpacity={0.7}
          >
            <HeartIcon
              size={20}
              color={liked ? "#EF4444" : "#9CA3AF"}
              filled={liked}
            />
            <Text style={styles.actionCount}>
              {liked ? post.likes + 1 : post.likes}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
            <MessageCircleIcon size={20} color="#9CA3AF" />
            <Text style={styles.actionCount}>{post.comments}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity activeOpacity={0.7}>
          <Share2Icon size={20} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  postAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 4,
  },
  postUserRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 3,
  },
  postUserName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  postBadge: {
    fontSize: 14,
  },
  postTime: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  postContent: {
    fontSize: 15,
    color: "#111827",
    lineHeight: 22,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  achievementBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(245,166,35,0.15)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginHorizontal: 16,
    marginBottom: 12,
    gap: 7,
  },
  achievementText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 5,
  },
  postImage: {
    width: "100%",
    height: 220,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    paddingVertical: 14,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#E5E7EB",
  },
  statLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 3,
  },
  statValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  postActionsLeft: {
    flexDirection: "row",
    gap: 20,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionCount: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 5,
  },
});

