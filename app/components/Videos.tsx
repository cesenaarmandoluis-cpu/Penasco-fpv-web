"use client";

import { motion } from "framer-motion";

type Language = "en" | "es";

type VideosProps = {
  language: Language;
};

const videos = [
  {
    titleEn: "Cinematic Video",
    titleEs: "Video Cinematográfico",
    categoryEn: "Real Estate Media",
    categoryEs: "Producción Inmobiliaria",
    src: "/videos/video-1.mp4",
    descriptionEn:
      "Visual production for properties with a modern, elegant, and professional presentation.",
    descriptionEs:
      "Producción visual para mostrar propiedades con una presentación moderna, elegante y profesional.",
  },
  {
    titleEn: "Drone & FPV",
    titleEs: "Drone y FPV",
    categoryEn: "Aerial Content",
    categoryEs: "Contenido Aéreo",
    src: "/videos/video-2.mp4",
    descriptionEn:
      "Aerial shots and dynamic tours to highlight views, location, architecture, and experiences.",
    descriptionEs:
      "Tomas aéreas y recorridos dinámicos para resaltar vistas, ubicación, arquitectura y experiencias.",
  },
];

export default function Videos({ language }: VideosProps) {
  const text =
    language === "en"
      ? {
          eyebrow: "Videos",
          title: "Cinematic content",
          description:
            "We create videos for properties, hotels, businesses, and projects that need a high-impact visual presentation.",
        }
      : {
          eyebrow: "Videos",
          title: "Contenido cinematográfico",
          description:
            "Creamos videos para propiedades, hoteles, negocios y proyectos que necesitan una presentación visual de alto impacto.",
        };

  return (
    <section id="videos" className="bg-[#050505] px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.5em] text-white/40">
            {text.eyebrow}
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">{text.title}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
            {text.description}
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {videos.map((video, index) => (
            <motion.article
              key={video.src}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.15 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <video
                src={video.src}
                className="h-[360px] w-full object-cover"
                controls
                muted
                playsInline
                preload="metadata"
              />

              <div className="p-8">
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
                  {language === "en" ? video.categoryEn : video.categoryEs}
                </p>

                <h3 className="text-3xl font-bold">
                  {language === "en" ? video.titleEn : video.titleEs}
                </h3>

                <p className="mt-4 leading-7 text-white/60">
                  {language === "en"
                    ? video.descriptionEn
                    : video.descriptionEs}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}