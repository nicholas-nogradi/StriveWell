export type Category = {
  id: number;
  name: string;
  iconType: "zap" | "flame" | "dumbbell" | "heart" | "trending";
  color: string;
};

export type Workout = {
  id: number;
  title: string;
  category: string;
  duration: number;
  calories: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image: string;
};

