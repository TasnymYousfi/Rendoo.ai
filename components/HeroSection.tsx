"use client";

import { LogIn } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 sm:mx-6 lg:mx-8 mt-4 min-h-[260px] sm:min-h-[320px]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1400&q=80')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/70 to-primary/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[260px] sm:min-h-[320px] px-6 py-10">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
          Bienvenue sur{" "}
          <span className="gradient-text">Rendoo</span>
          {" "}!
        </h1>
        <p className="text-white/80 text-base sm:text-lg max-w-md mb-8">
          Connectez-vous et créez votre première activité dès aujourd&apos;hui 🙂
        </p>
        <button className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-150 text-sm sm:text-base">
          <LogIn size={18} />
          Commencer
        </button>
      </div>

      {/* Slide indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <div className="w-10 h-1 bg-white/50 rounded-full" />
      </div>
    </section>
  );
}
