"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, X, TrendingUp } from "lucide-react";
import { debounce } from "@/lib/utils";
import { activities } from "@/data/activities";

type Props = { query: string; onQueryChange: (q: string) => void };

const trending = ["Football", "Yoga", "Tennis", "Kayak", "Running"];

export default function SmartSearchBar({ query, onQueryChange }: Props) {
  const [localValue, setLocalValue] = useState(query);
  const [focused, setFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Debounced update to parent
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedChange = useCallback(
    debounce((val: string) => onQueryChange(val), 280),
    [onQueryChange]
  );

  useEffect(() => { debouncedChange(localValue); }, [localValue, debouncedChange]);

  // Build suggestions from activity titles + tags
  useEffect(() => {
    if (!localValue.trim()) { setSuggestions([]); return; }
    const lower = localValue.toLowerCase();
    const results = new Set<string>();
    activities.forEach((a) => {
      if (a.title.toLowerCase().includes(lower)) results.add(a.title);
      a.tags.forEach((t) => { if (t.toLowerCase().includes(lower)) results.add(t); });
      if (a.categoryLabel.toLowerCase().includes(lower)) results.add(a.categoryLabel);
    });
    setSuggestions(Array.from(results).slice(0, 6));
  }, [localValue]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const pickSuggestion = (s: string) => {
    setLocalValue(s);
    onQueryChange(s);
    setFocused(false);
    inputRef.current?.blur();
  };

  const clear = () => { setLocalValue(""); onQueryChange(""); inputRef.current?.focus(); };

  const showDropdown = focused && (suggestions.length > 0 || localValue === "");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-1" ref={wrapperRef}>
      <div className="relative">
        {/* Input */}
        <div className={`flex items-center gap-2 bg-white border rounded-2xl px-4 py-3 shadow-sm transition-all duration-150 ${focused ? "border-primary ring-2 ring-primary/20 shadow-md" : "border-gray-200"}`}>
          <Search size={18} className={focused ? "text-primary" : "text-gray-400"} />
          <input
            ref={inputRef}
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="Rechercher une activité, un lieu, une catégorie…"
            className="flex-1 text-sm outline-none bg-transparent text-gray-700 placeholder-gray-400"
          />
          {localValue && (
            <button onClick={clear} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Dropdown */}
        {showDropdown && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-card-hover border border-gray-100 overflow-hidden z-40 animate-fade-slide-up">
            {localValue === "" ? (
              <div className="p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <TrendingUp size={13} />
                  Tendances
                </p>
                <div className="flex flex-wrap gap-2">
                  {trending.map((t) => (
                    <button
                      key={t}
                      onClick={() => pickSuggestion(t)}
                      className="px-3 py-1.5 bg-primary/8 text-primary text-xs font-medium rounded-lg hover:bg-primary/15 transition-colors"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ul>
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      onClick={() => pickSuggestion(s)}
                      className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors text-left"
                    >
                      <Search size={14} className="text-gray-300 shrink-0" />
                      <span>
                        {/* Bold the matching part */}
                        {s.split(new RegExp(`(${localValue})`, "gi")).map((part, i) =>
                          part.toLowerCase() === localValue.toLowerCase()
                            ? <strong key={i} className="text-primary font-semibold">{part}</strong>
                            : part
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
