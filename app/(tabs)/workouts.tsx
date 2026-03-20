import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Line } from "react-native-svg";
import { PlayIcon } from "../components/icons";
import { CategoryButton } from "../components/workouts/CategoryButton";
import { WorkoutCard } from "../components/workouts/WorkoutCard";
import type { Category, Workout } from "../components/workouts/types";

// --- Icon Components ---

function SearchIcon({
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
      <Circle cx="11" cy="11" r="8" />
      <Line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Svg>
  );
}

// --- Main Component ---

export default function WorkoutLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: Category[] = [
    { id: 1, name: "All", iconType: "zap", color: "#4A90E2" },
    { id: 2, name: "HIIT", iconType: "flame", color: "#F5A623" },
    { id: 3, name: "Strength", iconType: "dumbbell", color: "#7ED321" },
    { id: 4, name: "Yoga", iconType: "heart", color: "#4A90E2" },
    { id: 5, name: "Cardio", iconType: "trending", color: "#F5A623" },
  ];

  const workouts: Workout[] = [
    {
      id: 1,
      title: "Full Body HIIT",
      category: "HIIT",
      duration: 30,
      calories: 350,
      difficulty: "Intermediate",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Upper Body Strength",
      category: "Strength",
      duration: 45,
      calories: 280,
      difficulty: "Advanced",
      image:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Morning Yoga Flow",
      category: "Yoga",
      duration: 25,
      calories: 120,
      difficulty: "Beginner",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      title: "Cardio Blast",
      category: "Cardio",
      duration: 35,
      calories: 400,
      difficulty: "Intermediate",
      image:
        "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Core Crusher",
      category: "Strength",
      duration: 20,
      calories: 180,
      difficulty: "Beginner",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Power Yoga",
      category: "Yoga",
      duration: 40,
      calories: 200,
      difficulty: "Advanced",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop",
    },
  ];

  const filteredWorkouts = workouts.filter((w) => {
    const matchesCategory =
      selectedCategory === "All" || w.category === selectedCategory;
    const matchesSearch = w.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Fixed Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Workout Library</Text>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <SearchIcon size={18} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workouts..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Categories */}
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          >
            {categories.map((cat) => (
              <CategoryButton
                key={cat.id}
                category={cat}
                selected={selectedCategory === cat.name}
                onPress={() => setSelectedCategory(cat.name)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Workouts List */}
        <View style={styles.workoutsList}>
          {filteredWorkouts.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No workouts found</Text>
            </View>
          ) : (
            filteredWorkouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))
          )}
        </View>

        {/* Bottom padding for FAB */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <PlayIcon size={24} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#4A90E2",
  },

  // Header
  header: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    marginLeft: 8,
    padding: 0,
  },

  // Scroll
  scrollContainer: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  // Categories
  categoriesSection: {
    paddingVertical: 20,
  },
  categoriesList: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
    marginRight: 10,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },

  // Workouts
  workoutsList: {
    paddingHorizontal: 20,
    gap: 16,
  },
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
    // Simulates gradient: darker at bottom, lighter at top
    // Full gradient requires expo-linear-gradient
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

  // Card Footer
  workoutFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  difficultyBadge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  difficultyText: {
    fontSize: 13,
    fontWeight: "600",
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

  // Empty state
  emptyState: {
    paddingVertical: 60,
    alignItems: "center",
  },
  emptyStateText: {
    fontSize: 16,
    color: "#9CA3AF",
  },

  // FAB
  fab: {
    position: "absolute",
    bottom: 32,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F5A623",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#F5A623",
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
});
