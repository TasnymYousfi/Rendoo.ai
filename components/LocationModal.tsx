"use client";

import { useState, useEffect, useRef } from "react";
import { MapPin, Navigation, X, Search } from "lucide-react";

const SUGGESTED_CITIES = [
  "Tunis, Tunisie",
  "La Marsa, Tunisie",
  "Gammarth, Tunisie",
  "Ariana, Tunisie",
  "Ben Arous, Tunisie",
  "Sfax, Tunisie",
  "Sousse, Tunisie",
];

type Props = { onClose: () => void; location: string; onSelect: (loc: string) => void };

export default function LocationModal({ onClose, location, onSelect }: Props) {
  const [query, setQuery] = useState(location);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const filtered = query
    ? SUGGESTED_CITIES.filter((c) => c.toLowerCase().includes(query.toLowerCase()))
    : SUGGESTED_CITIES;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary font-bold text-base">
            <MapPin size={18} />
            Localisation
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        <p className="text-sm text-gray-500 mb-3">Où jouez-vous habituellement ?</p>

        {/* Search input */}
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une ville…"
            className="w-full pl-9 pr-9 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={15} />
            </button>
          )}
        </div>

        {/* Use current location */}
        <button
          onClick={() => { onSelect("Ma position actuelle"); onClose(); }}
          className="flex items-center gap-2 w-full bg-primary text-white font-semibold py-2.5 rounded-xl text-sm mb-4 justify-center hover:bg-primary-dark transition-colors"
        >
          <Navigation size={16} />
          Localisation actuelle
        </button>

        {/* Suggestions */}
        <div className="space-y-1 max-h-44 overflow-y-auto">
          {filtered.map((city) => (
            <button
              key={city}
              onClick={() => { onSelect(city); onClose(); }}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors text-left"
            >
              <MapPin size={14} className="text-gray-400 shrink-0" />
              {city}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 mt-4 text-center">
          ⓘ Seule votre ville et votre pays seront visibles sur votre profil pour les autres joueurs
        </p>
      </div>
    </div>
  );
}
