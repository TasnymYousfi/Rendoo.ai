"use client";

import { useState } from "react";
import { Search, Users, User, LogIn, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = { label: string; icon: React.ReactNode; href: string };

const navItems: NavItem[] = [
  { label: "Recherche", icon: <Search size={16} />, href: "#" },
  { label: "Groupes",   icon: <Users  size={16} />, href: "#" },
  { label: "Profil",    icon: <User   size={16} />, href: "#" },
];

export default function Navbar() {
  const [active, setActive] = useState("Recherche");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
              R
            </div>
            <span className="text-primary font-bold text-lg tracking-tight">
              Rendoo<span className="text-accent">.</span>ai
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                  active === item.label
                    ? "text-primary border-b-2 border-primary rounded-none pb-[6px]"
                    : "text-gray-500 hover:text-primary hover:bg-primary/5"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors duration-150">
              <LogIn size={16} />
              Se connecter
            </button>
            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 animate-fade-slide-up">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { setActive(item.label); setMobileOpen(false); }}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                  active === item.label ? "text-primary bg-primary/5" : "text-gray-600 hover:bg-gray-50"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <button className="flex items-center gap-2 mt-2 w-full bg-primary text-white text-sm font-semibold px-4 py-3 rounded-xl">
              <LogIn size={16} />
              Se connecter
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
