export type Category = {
  id: string;
  label: string;
  icon: string;
  color: string;
  bg: string;
};

export const categories: Category[] = [
  { id: "all",          label: "Toutes",        icon: "⚡", color: "text-primary",    bg: "bg-primary/10" },
  { id: "sea",          label: "Sea",            icon: "🌊", color: "text-cyan-700",   bg: "bg-cyan-100" },
  { id: "football",     label: "Football",       icon: "⚽", color: "text-green-700",  bg: "bg-green-100" },
  { id: "tennis",       label: "Tennis",         icon: "🎾", color: "text-yellow-700", bg: "bg-yellow-100" },
  { id: "padel",        label: "Padel",          icon: "🏓", color: "text-orange-700", bg: "bg-orange-100" },
  { id: "cycling",      label: "Cyclisme",       icon: "🚴", color: "text-purple-700", bg: "bg-purple-100" },
  { id: "team-building",label: "Team Building",  icon: "🤝", color: "text-rose-700",   bg: "bg-rose-100" },
  { id: "yoga",         label: "Yoga",           icon: "🧘", color: "text-teal-700",   bg: "bg-teal-100" },
  { id: "running",      label: "Running",        icon: "🏃", color: "text-red-700",    bg: "bg-red-100" },
  { id: "basketball",   label: "Basketball",     icon: "🏀", color: "text-amber-700",  bg: "bg-amber-100" },
];
