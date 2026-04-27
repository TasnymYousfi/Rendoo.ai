import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rendoo – Découvrez des activités près de vous",
  description: "Trouvez et créez des activités sportives et sociales autour de vous.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-surface">{children}</body>
    </html>
  );
}
