"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";

type Props = {
  selected: string[];
  onToggle: (id: string) => void;
};

export default function CategoryFilter({ selected, onToggle }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "right" ? 180 : -180, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
      <div className="flex items-center gap-2">
        <button
          onClick={() => scroll("left")}
          className="hidden sm:flex shrink-0 p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft size={15} className="text-gray-500" />
        </button>

        <div ref={scrollRef} className="flex gap-2 overflow-x-auto scrollbar-hide flex-1">
          {categories.map((cat) => {
            const isActive =
              cat.id === "all"
                ? selected.length === 0
                : selected.includes(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => onToggle(cat.id)}
                className={cn(
                  "flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-2xl text-xs font-semibold border transition-all duration-150",
                  isActive
                    ? "bg-primary text-white border-primary shadow-sm scale-105"
                    : `${cat.bg} ${cat.color} border-transparent hover:scale-105 hover:shadow-sm`
                )}
              >
                <span className="text-sm leading-none">{cat.icon}</span>
                {cat.label}
                {/* Badge showing count when active */}
                {isActive && cat.id !== "all" && (
                  <span className="ml-0.5 bg-white/25 text-white rounded-full text-[10px] px-1.5 py-0.5 leading-none">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => scroll("right")}
          className="hidden sm:flex shrink-0 p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight size={15} className="text-gray-500" />
        </button>
      </div>

      {/* Active filters summary */}
      {selected.length > 1 && (
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-500 animate-fade-slide-up">
          <span>{selected.length} catégories sélectionnées</span>
          <button
            onClick={() => selected.forEach((id) => onToggle(id))}
            className="text-primary font-semibold hover:underline"
          >
            Tout effacer
          </button>
        </div>
      )}
    </div>
  );
}
