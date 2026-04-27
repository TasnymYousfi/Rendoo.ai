"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import LocationBar from "@/components/LocationBar";
import DateSelector from "@/components/DateSelector";
import SmartSearchBar from "@/components/SmartSearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import ActivityGrid from "@/components/ActivityGrid";
import CTASection from "@/components/CTASection";
import { activities } from "@/data/activities";
import { generateDates } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

const todayIso = generateDates(1)[0].isoDate;

export default function HomePage() {
  const [location, setLocation] = useState("Tunis, Tunisie");
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const toggleCategory = (id: string) => {
    if (id === "all") { setSelectedCategories([]); return; }
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const filtered = useMemo(() => {
    let list = activities;

    if (selectedCategories.length > 0) {
      list = list.filter((a) => selectedCategories.includes(a.category));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.categoryLabel.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return list;
  }, [selectedCategories, searchQuery]);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <main className="pb-16">
        {/* Hero */}
        <HeroSection />

        {/* Stats */}
        <StatsSection />

        {/* Location */}
        <LocationBar location={location} onLocationChange={setLocation} />

        {/* Date selector */}
        <DateSelector selected={selectedDate} onSelect={setSelectedDate} />

        {/* Smart search bar — THE IMPROVEMENT */}
        <SmartSearchBar query={searchQuery} onQueryChange={setSearchQuery} />

        {/* Category filters (multi-select) */}
        <CategoryFilter selected={selectedCategories} onToggle={toggleCategory} />

        {/* Section header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              Activités
              {filtered.length > 0 && (
                <span className="text-xs bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded-full">
                  {filtered.length}
                </span>
              )}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">Toutes les activités</p>
          </div>
          <button className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline">
            Voir tout
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Activity grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ActivityGrid activities={filtered} />
        </div>

        {/* CTA */}
        <CTASection />
      </main>
    </div>
  );
}
