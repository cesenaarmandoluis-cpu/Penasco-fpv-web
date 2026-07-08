"use client";

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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

        <nav className="hidden gap-10 text-white/80 md:flex">
          <a href="#inicio" className="hover:text-white">
            Inicio
          </a>

          <a href="#servicios" className="hover:text-white">
            Servicios
          </a>

          <a href="#portafolio" className="hover:text-white">
            Portafolio
          </a>

          <a href="#videos" className="hover:text-white">
            Videos
          </a>

          <a href="#contacto" className="hover:text-white">
            Contacto
          </a>
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl text-white md:hidden"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5 text-white/80">
            <a onClick={() => setIsOpen(false)} href="#inicio">
              Inicio
            </a>

            <a onClick={() => setIsOpen(false)} href="#servicios">
              Servicios
            </a>

            <a onClick={() => setIsOpen(false)} href="#portafolio">
              Portafolio
            </a>

            <a onClick={() => setIsOpen(false)} href="#videos">
              Videos
            </a>

            <a onClick={() => setIsOpen(false)} href="#contacto">
              Contacto
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}