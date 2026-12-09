import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PEÑASCO FPV | Foto, Video, Drone y 360 Tours",
  description:
    "Producción audiovisual profesional en Puerto Peñasco: fotografía inmobiliaria, video cinematográfico, tomas con drone, FPV y recorridos 360 para casas, condominios, hoteles y negocios.",
  other: {
    "business-profile-verification": "2QcAgj_G4-qvMXbM-CT8EHaQyfHRcU7q0EJUwnR7yKU",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
