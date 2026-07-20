"use client";

import { motion } from "framer-motion";

type Language = "en" | "es";

type VideosProps = {
  language: Language;
};

const videos = [
  {
    titleEn: "Real Estate Showcase",
    titleEs: "Presentación Inmobiliaria",
    categoryEn: "Real Estate Media",
    categoryEs: "Producción Inmobiliaria",
    youtubeUrl: "https://www.youtube.com/embed/6vNDwYcpybs",
    descriptionEn:
      "Cinematic real estate content created to highlight spaces, atmosphere, views, and lifestyle.",
    descriptionEs:
      "Contenido inmobiliario cinematográfico creado para destacar espacios, atmósfera, vistas y estilo de vida.",
  },
  {
    titleEn: "Villa Ensueño Tour",
    titleEs: "Recorrido Villa Ensueño",
    categoryEn: "Luxury Property Video",
    categoryEs: "Video de Propiedad de Lujo",
    youtubeUrl: "https://www.youtube.com/embed/4IejwBnUbnw",
    descriptionEn:
      "A visual tour designed to present the property experience with elegance and high visual impact.",
    descriptionEs:
      "Recorrido visual diseñado para presentar la experiencia de la propiedad con elegancia y alto impacto visual.",
  },
  {
    titleEn: "Velero 703",
    titleEs: "Velero 703",
    categoryEn: "Vacation Rental Content",
    categoryEs: "Contenido para Renta Vacacional",
    youtubeUrl: "https://www.youtube.com/embed/WjMWbXZyBGs",
    descriptionEn:
      "Professional video content created for property marketing, rentals, and social media promotion.",
    descriptionEs:
      "Contenido en video profesional creado para marketing inmobiliario, rentas y promoción en redes sociales.",
  },
  {
    titleEn: "Oceanfront Property",
    titleEs: "Propiedad Frente al Mar",
    categoryEn: "Real Estate Media",
    categoryEs: "Producción Inmobiliaria",
    youtubeUrl: "https://www.youtube.com/embed/ZMm6KuYX_Ec",
    descriptionEn:
      "Visual content focused on views, interiors, comfort, and the oceanfront lifestyle.",
    descriptionEs:
      "Contenido visual enfocado en vistas, interiores, comodidad y estilo de vida frente al mar.",
  },
  {
    titleEn: "Interior Experience",
    titleEs: "Experiencia Interior",
    categoryEn: "Property Video",
    categoryEs: "Video de Propiedad",
    youtubeUrl: "https://www.youtube.com/embed/8tniKgihqJw",
    descriptionEn:
      "Interior video production designed to showcase design, lighting, comfort, and guest experience.",
    descriptionEs:
      "Producción de video interior diseñada para mostrar diseño, iluminación, comodidad y experiencia del huésped.",
  },
  {
    titleEn: "Property Highlights",
    titleEs: "Momentos Destacados",
    categoryEn: "Promotional Video",
    categoryEs: "Video Promocional",
    youtubeUrl: "https://www.youtube.com/embed/9IfR4Fbu7_E",
    descriptionEn:
      "A short promotional piece focused on the strongest visual selling points of the property.",
    descriptionEs:
      "Pieza promocional corta enfocada en los puntos visuales más fuertes de la propiedad.",
  },
  {
    titleEn: "Lifestyle Reel",
    titleEs: "Reel de Estilo de Vida",
    categoryEn: "Social Media Content",
    categoryEs: "Contenido para Redes",
    youtubeUrl: "https://www.youtube.com/embed/Yn-pRPQfAwM",
    descriptionEn:
      "Short-form video ideal for social media, property campaigns, and digital promotion.",
    descriptionEs:
      "Video corto ideal para redes sociales, campañas inmobiliarias y promoción digital.",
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
              key={video.youtubeUrl}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.15 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <div className="aspect-video w-full overflow-hidden bg-black">
                <iframe
                  src={video.youtubeUrl}
                  title={language === "en" ? video.titleEn : video.titleEs}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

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