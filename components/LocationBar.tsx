"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import LocationModal from "./LocationModal";

type Props = { location: string; onLocationChange: (loc: string) => void };

export default function LocationBar({ location, onLocationChange }: Props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-between w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm hover:border-primary/40 hover:shadow-md transition-all duration-150 group"
        >
          <span className="text-sm text-gray-700 font-medium">{location}</span>
          <MapPin size={18} className="text-gray-400 group-hover:text-primary transition-colors" />
        </button>
      </div>

      {showModal && (
        <LocationModal
          location={location}
          onSelect={onLocationChange}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
