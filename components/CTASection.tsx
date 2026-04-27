import { Plus, Users } from "lucide-react";

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 p-8 flex flex-col items-center text-center shadow-card">
        {/* Illustration */}
        <div className="w-20 h-20 mb-4 relative">
          {/* Simple SVG person at a signpost */}
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="40" cy="18" r="10" fill="#e0e7ef" />
            <rect x="36" y="30" width="8" height="22" rx="4" fill="#c7d4e8" />
            <rect x="44" y="34" width="20" height="8" rx="3" fill="#1e3a5f" />
            <rect x="44" y="44" width="16" height="8" rx="3" fill="#f5c518" />
            <line x1="44" y1="26" x2="44" y2="60" stroke="#9bacc8" strokeWidth="2" />
          </svg>
        </div>

        <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-2">
          Vous ne trouvez pas votre espace ?
        </h2>
        <p className="text-sm text-gray-500 max-w-sm mb-6">
          Créez votre groupe, ajoutez un espace personnalisée et invitez d&apos;autres personnes à rejoindre !
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-2xl text-sm transition-colors duration-150 shadow-md hover:shadow-lg">
            <Plus size={16} />
            Créez votre activité
          </button>
          <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-primary border border-primary/30 font-semibold px-6 py-3 rounded-2xl text-sm transition-colors duration-150">
            <Users size={16} />
            Inviter des amis
          </button>
        </div>
      </div>
    </section>
  );
}
