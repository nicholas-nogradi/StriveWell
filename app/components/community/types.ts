export type Stats = {
  distance: string;
  time: string;
  calories: number;
};

export type Post = {
  id: number;
  user: { name: string; avatar: string; badge: string };
  content: string;
  image?: string;
  stats?: Stats;
  likes: number;
  comments: number;
  time: string;
  achievement?: string;
};

export type Challenge = {
  id: number;
  name: string;
  participants: number;
  daysLeft: number;
  iconType: "trending" | "flame" | "users";
  color: string;
};

export type LeaderboardUser = {
  rank: number;
  name: string;
  points: number;
  avatar: string;
};

