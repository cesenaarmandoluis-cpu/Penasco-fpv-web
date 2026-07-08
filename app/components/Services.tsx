"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Fotografía Profesional",
    icon: "📸",
    description:
      "Imágenes de alta calidad para casas, condominios, hoteles, resorts y propiedades vacacionales.",
  },
  {
    title: "Drone Aéreo y FPV",
    icon: "🚁",
    description:
      "Tomas aéreas cinematográficas para mostrar ubicación, vistas, amenidades y entorno.",
  },
  {
    title: "Video Cinematográfico",
    icon: "🎥",
    description:
      "Videos profesionales para promocionar propiedades, desarrollos, negocios y proyectos.",
  },
  {
    title: "Recorridos 360°",
    icon: "🌐",
    description:
      "Experiencias virtuales para que los clientes recorran una propiedad desde cualquier lugar.",
  },
  {
    title: "Hoteles y Resorts",
    icon: "🏨",
    description:
      "Contenido visual premium para destacar habitaciones, amenidades, restaurantes y experiencias.",
  },
  {
    title: "Contenido para Redes",
    icon: "📱",
    description:
      "Reels, videos verticales y material optimizado para Facebook, Instagram, TikTok y campañas.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-[#050505] px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.5em] text-white/40">
            Nuestros Servicios
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Soluciones visuales que venden
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
            Creamos contenido profesional para propiedades, hoteles, negocios y
            proyectos que necesitan destacar con una imagen de alto impacto.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: index * 0.12,
              }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.07]"
            >
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-3xl transition duration-300 group-hover:scale-110">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold">{service.title}</h3>

              <p className="mt-4 leading-7 text-white/60">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}