"use client";

import Image from "next/image";
import { MapPin, Star, Users, ArrowRight } from "lucide-react";
import type { Activity } from "@/data/activities";

type Props = { activity: Activity; style?: React.CSSProperties };

export default function ActivityCard({ activity, style }: Props) {
  const occupancy = Math.round((activity.participants / activity.maxParticipants) * 100);
  const spotsLeft = activity.maxParticipants - activity.participants;

  return (
    <div
      className="card-lift bg-white rounded-2xl overflow-hidden shadow-card border border-gray-50 flex flex-col animate-fade-slide-up"
      style={style}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={activity.image}
          alt={activity.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Category badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold ${activity.categoryBg} ${activity.categoryColor} shadow-sm`}>
          <span>{activity.categoryIcon}</span>
          {activity.categoryLabel}
        </div>
        {/* Featured badge */}
        {activity.featured && (
          <div className="absolute top-3 right-3 bg-accent text-primary text-[10px] font-bold px-2 py-0.5 rounded-lg">
            ★ TOP
          </div>
        )}
        {/* Gradient bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2">{activity.title}</h3>

        <div className="flex items-center gap-1.5 text-gray-500 text-xs">
          <MapPin size={12} className="shrink-0" />
          <span className="line-clamp-1">{activity.location}</span>
        </div>

        {/* Rating + spots */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-amber-500 font-semibold">
            <Star size={12} fill="currentColor" />
            {activity.rating}
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Users size={12} />
            <span>
              <span className={spotsLeft <= 2 ? "text-rose-600 font-semibold" : "text-gray-600"}>
                {spotsLeft}
              </span>
              {" "}place{spotsLeft > 1 ? "s" : ""} restante{spotsLeft > 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Occupancy bar */}
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${occupancy >= 80 ? "bg-rose-400" : occupancy >= 50 ? "bg-amber-400" : "bg-emerald-400"}`}
            style={{ width: `${occupancy}%` }}
          />
        </div>

        {/* CTA */}
        <button className="mt-auto flex items-center justify-center gap-1.5 w-full bg-primary hover:bg-primary-dark text-white text-xs font-bold py-2.5 rounded-xl transition-colors duration-150">
          Voir plus
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
