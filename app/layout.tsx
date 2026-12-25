import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPORTS ANALYST PRO 2.0",
  description: "Plataforma de análisis estadístico deportivo y evaluación de mercados."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}