import React from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { FlameIcon, PlayIcon, TrophyIcon, TrendingUpIcon } from "../components/icons";
import { RingProgress } from "../components/home/RingProgress";

// const { width } = Dimensions.get("window");

// --- Icon Components (inline SVG-based via react-native-svg) ---

function FootprintsIcon({
  size = 20,
  color = "#fff",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M4 16v-2.38C4 11.5 2.97 10.43 3 8c.03-2.37 1.81-4 4-4 .97 0 2 .35 2.5 1.5C10.5 7.24 10 8 10 9.5c0 1.1.22 2 .5 3l.5 2H4zm16-5.38C20 12.5 21.03 13.57 21 16c-.03 2.37-1.81 4-4 4-.97 0-2-.35-2.5-1.5C13.5 16.76 14 16 14 14.5c0-1.1-.22-2-.5-3L13 9h7v1.62z" />
    </Svg>
  );
}

function DropletsIcon({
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
      <Path
        d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"
        fill={color}
      />
      <Path
        d="M12.56 6.6A10.97 10.97 0 0014 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 01-11.91 4.97"
        fill={color}
      />
    </Svg>
  );
}

// --- Main Component ---

export default function HomeDashboard() {
  const todayStats = {
    caloriesBurned: 420,
    caloriesGoal: 600,
    steps: 7845,
    stepsGoal: 10000,
    hydration: 4,
    hydrationGoal: 8,
    workoutsCompleted: 1,
  };

  const upcomingClasses = [
    {
      id: 1,
      name: "HIIT Cardio Blast",
      time: "2:00 PM",
      instructor: "Sarah Chen",
    },
    { id: 2, name: "Yoga Flow", time: "6:30 PM", instructor: "Mike Torres" },
  ];

  const challenges = [
    { id: 1, name: "30-Day Plank Challenge", progress: 25 },
    { id: 2, name: "Run 50km This Month", progress: 42 },
  ];

  const calculateProgress = (current: number, goal: number) =>
    Math.min((current / goal) * 100, 100);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerGreeting}>Good Morning,</Text>
          <Text style={styles.headerTitle}>Ready to Strive?</Text>
        </View>

        <View style={styles.content}>
          {/* Today's Workout Card */}
          <View style={styles.workoutCard}>
            <View style={styles.workoutCardHeader}>
              <View>
                <Text style={styles.cardLabel}>Today&apos;s Workout</Text>
                <Text style={styles.cardTitle}>Full Body Strength</Text>
              </View>
              <View style={styles.flameIcon}>
                <FlameIcon size={24} color="#fff" />
              </View>
            </View>

            <View style={styles.workoutMeta}>
              <Text style={styles.metaText}>45 min</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>Intermediate</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>500 cal</Text>
            </View>

            <TouchableOpacity style={styles.startButton} activeOpacity={0.85}>
              <PlayIcon size={18} color="#fff" />
              <Text style={styles.startButtonText}>START WORKOUT</Text>
            </TouchableOpacity>
          </View>

          {/* Daily Progress */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Daily Progress</Text>

            <View style={styles.progressCard}>
              {/* Calories */}
              <View style={styles.progressRow}>
                <View style={styles.progressLeft}>
                  <View
                    style={[
                      styles.progressIconBg,
                      { backgroundColor: "#F5A62318" },
                    ]}
                  >
                    <FlameIcon size={20} color="#F5A623" />
                  </View>
                  <View>
                    <Text style={styles.progressName}>Calories Burned</Text>
                    <Text style={styles.progressSub}>
                      {todayStats.caloriesBurned} / {todayStats.caloriesGoal}{" "}
                      kcal
                    </Text>
                  </View>
                </View>
                <RingProgress
                  progress={calculateProgress(
                    todayStats.caloriesBurned,
                    todayStats.caloriesGoal,
                  )}
                  color="#F5A623"
                />
              </View>

              <View style={styles.divider} />

              {/* Steps */}
              <View style={styles.progressRow}>
                <View style={styles.progressLeft}>
                  <View
                    style={[
                      styles.progressIconBg,
                      { backgroundColor: "#4A90E218" },
                    ]}
                  >
                    <FootprintsIcon size={20} color="#4A90E2" />
                  </View>
                  <View>
                    <Text style={styles.progressName}>Steps</Text>
                    <Text style={styles.progressSub}>
                      {todayStats.steps.toLocaleString()} /{" "}
                      {todayStats.stepsGoal.toLocaleString()}
                    </Text>
                  </View>
                </View>
                <RingProgress
                  progress={calculateProgress(
                    todayStats.steps,
                    todayStats.stepsGoal,
                  )}
                  color="#4A90E2"
                />
              </View>

              <View style={styles.divider} />

              {/* Hydration */}
              <View style={styles.progressRow}>
                <View style={styles.progressLeft}>
                  <View
                    style={[
                      styles.progressIconBg,
                      { backgroundColor: "#7ED32118" },
                    ]}
                  >
                    <DropletsIcon size={20} color="#7ED321" />
                  </View>
                  <View>
                    <Text style={styles.progressName}>Hydration</Text>
                    <Text style={styles.progressSub}>
                      {todayStats.hydration} / {todayStats.hydrationGoal}{" "}
                      glasses
                    </Text>
                  </View>
                </View>
                <RingProgress
                  progress={calculateProgress(
                    todayStats.hydration,
                    todayStats.hydrationGoal,
                  )}
                  color="#7ED321"
                />
              </View>
            </View>
          </View>

          {/* Upcoming Classes */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Classes</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>

            {upcomingClasses.map((classItem) => (
              <View key={classItem.id} style={styles.classCard}>
                <View style={styles.classLeft}>
                  <View style={styles.classIconBg}>
                    <PlayIcon size={20} color="#fff" />
                  </View>
                  <View>
                    <Text style={styles.className}>{classItem.name}</Text>
                    <Text style={styles.classSubtext}>
                      {classItem.instructor} • {classItem.time}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity>
                  <Text style={styles.joinText}>Join</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Active Challenges */}
          <View style={[styles.section, { marginBottom: 32 }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Active Challenges</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>View All</Text>
              </TouchableOpacity>
            </View>

            {challenges.map((challenge) => (
              <View key={challenge.id} style={styles.challengeCard}>
                <View style={styles.challengeHeader}>
                  <View style={styles.challengeLeft}>
                    <TrophyIcon size={18} color="#F5A623" />
                    <Text style={styles.challengeName}>{challenge.name}</Text>
                  </View>
                  <View style={styles.challengePercent}>
                    <TrendingUpIcon size={14} color="#7ED321" />
                    <Text style={styles.challengePercentText}>
                      {challenge.progress}%
                    </Text>
                  </View>
                </View>
                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${challenge.progress}%` },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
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
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 48,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerGreeting: {
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 4,
    fontWeight: "400",
  },
  headerTitle: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  // Content wrapper
  content: {
    paddingHorizontal: 20,
    marginTop: -20,
  },

  // Workout Card
  workoutCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1.5,
    borderColor: "rgba(74,144,226,0.15)",
  },
  workoutCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardLabel: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  flameIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F5A623",
    alignItems: "center",
    justifyContent: "center",
  },
  workoutMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  metaText: {
    fontSize: 14,
    color: "#6B7280",
  },
  metaDot: {
    marginHorizontal: 8,
    color: "#D1D5DB",
    fontSize: 14,
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  startButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 1.2,
    marginLeft: 8,
  },

  // Sections
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  seeAll: {
    fontSize: 14,
    color: "#4A90E2",
    fontWeight: "500",
    marginBottom: 12,
  },

  // Progress Card
  progressCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  progressLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  progressIconBg: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  progressName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  progressSub: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 10,
  },

  // Class Cards
  classCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  classLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },
  classIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#4A90E2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  className: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  classSubtext: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  joinText: {
    color: "#4A90E2",
    fontWeight: "600",
    fontSize: 14,
  },

  // Challenge Cards
  challengeCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  challengeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  challengeLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  challengeName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 8,
  },
  challengePercent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  challengePercentText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7ED321",
    marginLeft: 4,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#4A90E2",
    borderRadius: 4,
  },
});
