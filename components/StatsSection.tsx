const stats = [
  { value: "200+", label: "Activités disponibles" },
  { value: "15",   label: "Catégories sportives" },
  { value: "100%", label: "Gratuit pour les joueurs" },
];

export default function StatsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl p-4 text-center shadow-card border border-gray-50"
          >
            <p className="text-2xl sm:text-3xl font-extrabold text-primary">{s.value}</p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-tight">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
