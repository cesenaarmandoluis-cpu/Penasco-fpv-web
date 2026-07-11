"use client";

import { motion } from "framer-motion";

type Language = "en" | "es";

type VideosProps = {
  language: Language;
};

const videos = [
  {
    titleEn: "Villa Ensueño Tour",
    titleEs: "Recorrido Villa Ensueño",
    categoryEn: "Real Estate Media",
    categoryEs: "Producción Inmobiliaria",
    src: "/videos/ensueno-1.mp4",
    poster: "/portfolio/villa-ensueno.png",
    descriptionEn:
      "A cinematic visual tour created to showcase the spaces, atmosphere, and experience of Villa Ensueño.",
    descriptionEs:
      "Recorrido visual cinematográfico para mostrar los espacios, la atmósfera y la experiencia de Villa Ensueño.",
  },
  {
    titleEn: "Velero 703 Tour",
    titleEs: "Recorrido Velero 703",
    categoryEn: "Real Estate Media",
    categoryEs: "Producción Inmobiliaria",
    src: "/videos/velero-703.mp4",
    poster: "/portfolio/velero-703.png",
    descriptionEn:
      "A cinematic visual tour created to showcase the space, atmosphere, and oceanfront lifestyle of Velero 703.",
    descriptionEs:
      "Recorrido visual cinematográfico para mostrar los espacios, la atmósfera y el estilo de vida frente al mar de Velero 703.",
  },
  {
    titleEn: "Interior Experience",
    titleEs: "Experiencia Interior",
    categoryEn: "Vacation Rental Content",
    categoryEs: "Contenido para Renta Vacacional",
    src: "/videos/velero-703-2.mp4",
    poster: "/portfolio/velero-703/1.png",
    descriptionEn:
      "Interior video content designed to highlight comfort, design, lighting, and guest experience.",
    descriptionEs:
      "Video interior diseñado para destacar comodidad, diseño, iluminación y experiencia del huésped.",
  },
  {
    titleEn: "Ocean View Details",
    titleEs: "Detalles con Vista al Mar",
    categoryEn: "Luxury Property Video",
    categoryEs: "Video de Propiedad de Lujo",
    src: "/videos/velero-703-3.mp4",
    poster: "/portfolio/velero-703/17.png",
    descriptionEn:
      "Visual content focused on the view, terrace, lifestyle, and unique details of the property.",
    descriptionEs:
      "Contenido visual enfocado en la vista, terraza, estilo de vida y detalles únicos de la propiedad.",
  },
  {
    titleEn: "Lifestyle Reel",
    titleEs: "Reel de Estilo de Vida",
    categoryEn: "Social Media Content",
    categoryEs: "Contenido para Redes",
    src: "/videos/velero-703-4.mp4",
    poster: "/portfolio/velero-703/24.jpg",
    descriptionEn:
      "Short-form video ideal for social media, rental promotion, and property marketing campaigns.",
    descriptionEs:
      "Video corto ideal para redes sociales, promoción de renta y campañas de marketing inmobiliario.",
  },
  {
    titleEn: "Property Highlights",
    titleEs: "Momentos Destacados",
    categoryEn: "Promotional Video",
    categoryEs: "Video Promocional",
    src: "/videos/velero-703-5.mp4",
    poster: "/portfolio/velero-703/30.jpg",
    descriptionEn:
      "A promotional video focused on the strongest visual selling points of the property.",
    descriptionEs:
      "Video promocional enfocado en los puntos visuales más fuertes de la propiedad.",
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
                poster={video.poster}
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