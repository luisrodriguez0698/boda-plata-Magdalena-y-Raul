import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bodas de Plata · Magdalena & Raúl",
  description: "25 años de amor. 1 de mayo de 2026 · Tuxtla Gutiérrez, Chiapas",
  openGraph: {
    title: "Bodas de Plata · Magdalena & Raúl",
    description: "Nos acompañas a celebrar nuestros 25 años juntos",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${greatVibes.variable} ${lato.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
