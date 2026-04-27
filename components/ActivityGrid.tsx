"use client";

import ActivityCard from "./ActivityCard";
import type { Activity } from "@/data/activities";
import { SearchX } from "lucide-react";

type Props = { activities: Activity[] };

export default function ActivityGrid({ activities }: Props) {
  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-slide-up">
        <div className="text-5xl mb-4">🏜️</div>
        <SearchX size={36} className="text-gray-300 mb-3" />
        <h3 className="text-gray-600 font-semibold text-base mb-1">Aucune activité trouvée</h3>
        <p className="text-gray-400 text-sm max-w-xs">
          Essayez de modifier vos filtres ou votre recherche pour découvrir plus d&apos;activités.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {activities.map((activity, i) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          style={{ animationDelay: `${i * 50}ms` }}
        />
      ))}
    </div>
  );
}
