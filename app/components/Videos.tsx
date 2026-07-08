"use client";

import { motion } from "framer-motion";

const videos = [
  {
    title: "Video Cinematográfico",
    category: "Real Estate Media",
    src: "/videos/video-1.mp4",
    description:
      "Producción visual para mostrar propiedades con una presentación moderna, elegante y profesional.",
  },
  {
    title: "Drone & FPV",
    category: "Aerial Content",
    src: "/videos/video-2.mp4",
    description:
      "Tomas aéreas y recorridos dinámicos para resaltar vistas, ubicación, arquitectura y experiencias.",
  },
];

export default function Videos() {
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
            Videos
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Contenido cinematográfico
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
            Creamos videos para propiedades, hoteles, negocios y proyectos que
            necesitan una presentación visual de alto impacto.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {videos.map((video, index) => (
            <motion.article
              key={video.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.15 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <div className="relative overflow-hidden bg-black">
                <video
                  src={video.src}
                  className="h-[360px] w-full object-cover"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                />
              </div>

              <div className="p-8">
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
                  {video.category}
                </p>

                <h3 className="text-3xl font-bold">{video.title}</h3>

                <p className="mt-4 leading-7 text-white/60">
                  {video.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}