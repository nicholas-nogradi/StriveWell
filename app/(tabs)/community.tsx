import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChallengeCard } from "../components/community/ChallengeCard";
import { LeaderboardRow } from "../components/community/LeaderboardRow";
import { PostCard } from "../components/community/PostCard";
import type {
  Challenge,
  LeaderboardUser,
  Post,
} from "../components/community/types";

// --- Main Component ---

export default function SocialFeed() {
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  const posts: Post[] = [
    {
      id: 1,
      user: {
        name: "Sarah Chen",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        badge: "🔥",
      },
      content:
        "Just completed my 30-day workout streak! Feeling stronger than ever 💪",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      likes: 124,
      comments: 18,
      time: "2 hours ago",
      achievement: "30-Day Streak",
    },
    {
      id: 2,
      user: {
        name: "Mike Torres",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        badge: "⭐",
      },
      content: "New personal record on my 5K run! 23:45 🏃‍♂️",
      stats: { distance: "5.0 km", time: "23:45", calories: 420 },
      likes: 89,
      comments: 12,
      time: "4 hours ago",
    },
    {
      id: 3,
      user: {
        name: "Emma Wilson",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
        badge: "💪",
      },
      content:
        "Morning yoga session complete! Starting the day with positive energy ☀️",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      likes: 156,
      comments: 23,
      time: "6 hours ago",
    },
    {
      id: 4,
      user: {
        name: "Alex Kumar",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        badge: "🎯",
      },
      content:
        "Hit my weight loss goal! Down 15 lbs in 2 months. Thank you StriveWell community! 🎉",
      likes: 234,
      comments: 45,
      time: "8 hours ago",
      achievement: "Weight Loss Goal",
    },
  ];

  const challenges: Challenge[] = [
    {
      id: 1,
      name: "Run 50K This Month",
      participants: 1247,
      daysLeft: 5,
      iconType: "trending",
      color: "#4A90E2",
    },
    {
      id: 2,
      name: "30-Day Plank Challenge",
      participants: 892,
      daysLeft: 12,
      iconType: "flame",
      color: "#F5A623",
    },
    {
      id: 3,
      name: "Yoga Everyday",
      participants: 654,
      daysLeft: 18,
      iconType: "users",
      color: "#7ED321",
    },
  ];

  const leaderboard: LeaderboardUser[] = [
    {
      rank: 1,
      name: "Jessica Lee",
      points: 2450,
      avatar:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    },
    {
      rank: 2,
      name: "David Park",
      points: 2280,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    },
    {
      rank: 3,
      name: "You",
      points: 2150,
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    },
  ];

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Community</Text>
          <Text style={styles.headerSubtitle}>Stay motivated together</Text>
        </View>

        {/* Active Challenges */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Challenges</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.challengeList}
          >
            {challenges.map((c) => (
              <ChallengeCard key={c.id} challenge={c} />
            ))}
          </ScrollView>
        </View>

        {/* Leaderboard */}
        <View style={[styles.section, { paddingHorizontal: 20 }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Leaderboard</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.leaderboardCard}>
            {leaderboard.map((user) => (
              <LeaderboardRow key={user.rank} user={user} />
            ))}
          </View>
        </View>

        {/* Community Feed */}
        <View style={[styles.section, { paddingHorizontal: 20 }]}>
          <Text style={styles.sectionTitle}>Community Feed</Text>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              liked={likedPosts.includes(post.id)}
              onToggleLike={() => toggleLike(post.id)}
            />
          ))}
        </View>

        {/* Load More */}
        <View style={styles.loadMoreWrapper}>
          <TouchableOpacity style={styles.loadMoreButton} activeOpacity={0.8}>
            <Text style={styles.loadMoreText}>Load More Posts</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#7ED321",
  },
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  // Header
  header: {
    backgroundColor: "#7ED321",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.88)",
  },

  // Section
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },
  seeAll: {
    fontSize: 14,
    color: "#4A90E2",
    fontWeight: "500",
  },

  // Challenges horizontal list
  challengeList: {
    paddingHorizontal: 20,
    gap: 12,
  },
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

  // Leaderboard
  leaderboardCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    gap: 6,
  },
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

  // Post Card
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

  // Load More
  loadMoreWrapper: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  loadMoreButton: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  loadMoreText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },
});
