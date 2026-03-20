import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Line, Path, Polyline } from "react-native-svg";
import { MenuIcon } from "../components/profile/MenuIcon";
import { StatIcon } from "../components/profile/StatIcon";
import type {
  Achievement,
  MenuSection,
  StatItem,
} from "../components/profile/types";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const ACHIEVEMENT_SIZE = (SCREEN_WIDTH - 40 - 32 - 16) / 3; // padding + card padding + gaps

// --- Icon Components ---

function SettingsIcon({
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
      <Circle cx="12" cy="12" r="3" />
      <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </Svg>
  );
}

function ChevronRightIcon({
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
      <Polyline points="9 18 15 12 9 6" />
    </Svg>
  );
}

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

function LogOutIcon({
  size = 20,
  color = "#EF4444",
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
      <Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <Polyline points="16 17 21 12 16 7" />
      <Line x1="21" y1="12" x2="9" y2="12" />
    </Svg>
  );
}

// --- Main Component ---

export default function ProfileSection() {
  const userStats: StatItem[] = [
    { label: "Workouts", value: "127", iconType: "trending", color: "#4A90E2" },
    { label: "Streak", value: "14 days", iconType: "award", color: "#F5A623" },
    { label: "Friends", value: "48", iconType: "users", color: "#7ED321" },
    { label: "Likes", value: "892", iconType: "heart", color: "#4A90E2" },
  ];

  const achievements: Achievement[] = [
    { id: 1, icon: "🔥", name: "7-Day Streak", unlocked: true },
    { id: 2, icon: "💪", name: "100 Workouts", unlocked: true },
    { id: 3, icon: "🏃", name: "First 10K", unlocked: true },
    { id: 4, icon: "⭐", name: "Weight Goal", unlocked: true },
    { id: 5, icon: "🎯", name: "Perfect Week", unlocked: false },
    { id: 6, icon: "👑", name: "Elite Member", unlocked: false },
  ];

  const menuItems: MenuSection[] = [
    {
      section: "Account",
      items: [
        { iconType: "settings", label: "Settings", color: "#4A90E2" },
        { iconType: "bell", label: "Notifications", color: "#F5A623" },
        { iconType: "award", label: "Achievements", color: "#7ED321" },
      ],
    },
    {
      section: "Support",
      items: [
        { iconType: "help", label: "Help Center", color: "#4A90E2" },
        { iconType: "users", label: "Invite Friends", color: "#7ED321" },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity
              style={styles.headerSettingsBtn}
              activeOpacity={0.8}
            >
              <SettingsIcon size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            {/* Avatar + Info */}
            <View style={styles.avatarRow}>
              <View style={styles.avatarWrapper}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop",
                  }}
                  style={styles.avatar}
                />
                <View style={styles.onlineDot} />
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>Alex Johnson</Text>
                <Text style={styles.userHandle}>@alexj</Text>
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumText}>PREMIUM</Text>
                </View>
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              {userStats.map((stat, index) => (
                <View key={index} style={styles.statItem}>
                  <View
                    style={[
                      styles.statIconBg,
                      { backgroundColor: stat.color + "20" },
                    ]}
                  >
                    <StatIcon type={stat.iconType} color={stat.color} />
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Achievements */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Achievements</Text>
              <TouchableOpacity>
                <Text style={styles.viewAll}>View All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.achievementsGrid}>
              {achievements.map((a) => (
                <View
                  key={a.id}
                  style={[
                    styles.achievementCell,
                    a.unlocked
                      ? styles.achievementUnlocked
                      : styles.achievementLocked,
                  ]}
                >
                  <Text style={styles.achievementEmoji}>{a.icon}</Text>
                  <Text
                    style={[
                      styles.achievementName,
                      !a.unlocked && { color: "#9CA3AF" },
                    ]}
                  >
                    {a.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Menu Sections */}
          {menuItems.map((section, sIdx) => (
            <View key={sIdx} style={styles.menuSection}>
              <Text style={styles.menuSectionTitle}>{section.section}</Text>
              <View style={styles.menuCard}>
                {section.items.map((item, iIdx) => (
                  <TouchableOpacity
                    key={iIdx}
                    style={[
                      styles.menuRow,
                      iIdx < section.items.length - 1 && styles.menuRowBorder,
                    ]}
                    activeOpacity={0.7}
                  >
                    <View style={styles.menuRowLeft}>
                      <View
                        style={[
                          styles.menuIconBg,
                          { backgroundColor: item.color + "20" },
                        ]}
                      >
                        <MenuIcon type={item.iconType} color={item.color} />
                      </View>
                      <Text style={styles.menuLabel}>{item.label}</Text>
                    </View>
                    <ChevronRightIcon size={18} color="#D1D5DB" />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          {/* Premium Banner */}
          <View style={styles.premiumBanner}>
            <View style={styles.premiumBannerHeader}>
              <AwardIcon size={22} color="#fff" />
              <Text style={styles.premiumBannerTitle}>Premium Member</Text>
            </View>
            <Text style={styles.premiumBannerBody}>
              You&apos;re enjoying all premium features including unlimited
              workouts, personalized meal plans, and priority support.
            </Text>
            <TouchableOpacity style={styles.manageSubBtn} activeOpacity={0.85}>
              <Text style={styles.manageSubText}>MANAGE SUBSCRIPTION</Text>
            </TouchableOpacity>
          </View>

          {/* Logout */}
          <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8}>
            <LogOutIcon size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>

          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#4A90E2",
  },
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  // Header
  header: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 72,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },
  headerSettingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Content
  content: {
    paddingHorizontal: 20,
    marginTop: -52,
  },

  // Profile Card
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: "#fff",
  },
  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#7ED321",
    borderWidth: 2,
    borderColor: "#fff",
  },
  userInfo: {
    flex: 1,
    gap: 3,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  userHandle: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  premiumBadge: {
    alignSelf: "flex-start",
    marginTop: 6,
    backgroundColor: "#4A90E2",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  premiumText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },

  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginBottom: 20,
  },

  // Stats
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 6,
  },
  statIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
  },
  statLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    textAlign: "center",
  },

  // Generic Card
  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },
  viewAll: {
    fontSize: 14,
    color: "#4A90E2",
    fontWeight: "500",
  },

  // Achievements
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  achievementCell: {
    width: ACHIEVEMENT_SIZE,
    height: ACHIEVEMENT_SIZE,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    gap: 6,
  },
  achievementUnlocked: {
    backgroundColor: "rgba(74,144,226,0.08)",
  },
  achievementLocked: {
    backgroundColor: "#F3F4F6",
    opacity: 0.55,
  },
  achievementEmoji: {
    fontSize: 28,
  },
  achievementName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },

  // Menu
  menuSection: {
    marginBottom: 16,
  },
  menuSectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },
  menuCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 15,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  menuIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: "#111827",
    marginLeft: 4,
  },

  // Premium Banner
  premiumBanner: {
    backgroundColor: "#4A90E2",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#4A90E2",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  premiumBannerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  premiumBannerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginLeft: 6,
  },
  premiumBannerBody: {
    fontSize: 14,
    color: "rgba(255,255,255,0.88)",
    lineHeight: 21,
    marginBottom: 16,
  },
  manageSubBtn: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  manageSubText: {
    color: "#4A90E2",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
  },

  // Logout
  logoutBtn: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#EF4444",
    marginLeft: 8,
  },
});
