"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn, generateDates } from "@/lib/utils";

type Props = { selected: string; onSelect: (iso: string) => void };

const dates = generateDates(21);

export default function DateSelector({ selected, onSelect }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "right" ? 200 : -200, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="relative flex items-center gap-1">
        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          className="hidden sm:flex shrink-0 p-1.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft size={16} className="text-gray-500" />
        </button>

        {/* Scrollable dates */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth flex-1"
        >
          {dates.map((d) => {
            const isSelected = d.isoDate === selected;
            return (
              <button
                key={d.isoDate}
                onClick={() => onSelect(d.isoDate)}
                className={cn(
                  "flex flex-col items-center shrink-0 w-14 py-2.5 rounded-xl transition-all duration-150 border text-xs font-medium",
                  isSelected
                    ? "bg-primary text-white border-primary shadow-md scale-105"
                    : d.isToday
                    ? "bg-white text-primary border-primary/30 hover:border-primary"
                    : "bg-white text-gray-600 border-gray-100 hover:border-primary/30 hover:text-primary"
                )}
              >
                <span className={cn("text-[10px] font-semibold", isSelected ? "text-white/80" : "text-gray-400")}>
                  {d.day}
                </span>
                <span className="text-base font-bold leading-tight">{d.date}</span>
                <span className={cn("text-[10px]", isSelected ? "text-white/70" : "text-gray-400")}>
                  {d.month}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          className="hidden sm:flex shrink-0 p-1.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight size={16} className="text-gray-500" />
        </button>
      </div>
    </div>
  );
}
