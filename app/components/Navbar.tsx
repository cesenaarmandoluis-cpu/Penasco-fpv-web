"use client";

import Image from "next/image";
import { useState } from "react";
import type { Language } from "../page";

type NavbarProps = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export default function Navbar({ language, setLanguage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems =
    language === "en"
      ? [
          { label: "Home", href: "#inicio" },
          { label: "Services", href: "#servicios" },
          { label: "Portfolio", href: "#portafolio" },
          { label: "Videos", href: "#videos" },
          { label: "Contact", href: "#contacto" },
        ]
      : [
          { label: "Inicio", href: "#inicio" },
          { label: "Servicios", href: "#servicios" },
          { label: "Portafolio", href: "#portafolio" },
          { label: "Videos", href: "#videos" },
          { label: "Contacto", href: "#contacto" },
        ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black/40 backdrop-blur-md transition-all duration-500">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#inicio" className="flex items-center">
          <Image
            src="/logo-penasco-fpv.png"
            alt="PEÑASCO FPV"
            width={170}
            height={70}
            priority
            className="mt-2 h-auto w-[120px] md:w-[150px]"
          />
        </a>

        <nav className="hidden items-center gap-8 text-white/80 md:flex">
          {menuItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </a>
          ))}

          <button
            onClick={() => setLanguage(language === "en" ? "es" : "en")}
            className="rounded-full border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
          >
            {language === "en" ? "ES" : "EN"}
          </button>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={() => setLanguage(language === "en" ? "es" : "en")}
            className="rounded-full border border-white/30 px-3 py-2 text-xs font-bold uppercase tracking-widest text-white"
          >
            {language === "en" ? "ES" : "EN"}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl text-white"
          >
            ☰
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5 text-white/80">
            {menuItems.map((item) => (
              <a
                key={item.href}
                onClick={() => setIsOpen(false)}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}