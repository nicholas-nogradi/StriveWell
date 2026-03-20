export type StatItem = {
  label: string;
  value: string;
  iconType: "trending" | "award" | "users" | "heart";
  color: string;
};

export type Achievement = {
  id: number;
  icon: string;
  name: string;
  unlocked: boolean;
};

export type MenuItem = {
  iconType: "settings" | "bell" | "award" | "help" | "users";
  label: string;
  color: string;
};

export type MenuSection = {
  section: string;
  items: MenuItem[];
};

