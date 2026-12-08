import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SyncroTime - Generador de Horarios Escolares y Universitarios",
    template: "%s | SyncroTime",
  },
  description:
    "Genere los horarios de su institución educativa con un motor de optimización, sin cruces de docentes ni salas.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
