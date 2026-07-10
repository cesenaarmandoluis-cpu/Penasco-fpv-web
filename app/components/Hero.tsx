"use client";

import { motion } from "framer-motion";
import type { Language } from "../page";

type HeroProps = {
  language: Language;
};

export default function Hero({ language }: HeroProps) {
  const text =
    language === "en"
      ? {
          eyebrow: "Luxury Real Estate Media",
          title: "PEÑASCO FPV",
          subtitle: "Real Estate Media",
          description:
            "We create visual content that helps properties stand out, build trust, and generate more sales.",
          primary: "View Our Work",
          secondary: "Request a Quote",
        }
      : {
          eyebrow: "Luxury Real Estate Media",
          title: "PEÑASCO FPV",
          subtitle: "Real Estate Media",
          description:
            "Creamos contenido visual que hace que las propiedades destaquen, inspiren confianza y generen más ventas.",
          primary: "Ver Nuestro Trabajo",
          secondary: "Solicitar Cotización",
        };

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 -mt-10 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="mb-6 text-sm uppercase tracking-[0.6em] text-white/70"
        >
          {text.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.4 }}
          className="text-6xl font-bold tracking-tight md:text-[8.5rem]"
        >
          {text.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.9 }}
          className="mt-8 text-xl uppercase tracking-[0.35em] text-white/80 md:text-2xl"
        >
          {text.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.2 }}
          className="mx-auto mt-6 max-w-2xl text-white/70"
        >
          {text.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.5 }}
          className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
        >
          <a
            href="#portafolio"
            className="rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition hover:scale-105 hover:bg-white/80"
          >
            {text.primary}
          </a>

          <a
            href="#contacto"
            className="rounded-full border border-white/50 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:scale-105 hover:bg-white hover:text-black"
          >
            {text.secondary}
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{
          duration: 1.6,
          delay: 2.2,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-3xl text-white/70"
      >
        ↓
      </motion.div>
    </section>
  );
}