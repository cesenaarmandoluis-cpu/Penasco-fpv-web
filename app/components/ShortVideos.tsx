"use client";

import { motion } from "framer-motion";

type Language = "en" | "es";

type ShortVideosProps = {
  language: Language;
};

const shortVideos = [
  {
  titleEn: "Sonoran Star 2G102 | Interior Reel",
  titleEs: "Sonoran Star 2G102 | Reel Interior",
  categoryEn: "Social Media Reel",
  categoryEs: "Reel para Redes",
  youtubeUrl: "https://www.youtube.com/embed/HTsRzGFDcoU",
},
{
  titleEn: "Sonoran Star 2G102 | Property Reel",
  titleEs: "Sonoran Star 2G102 | Reel de Propiedad",
  categoryEn: "Vertical Content",
  categoryEs: "Contenido Vertical",
  youtubeUrl: "https://www.youtube.com/embed/oNAwV-Z1ECw",
},
  {
    titleEn: "Short-Form Reel",
    titleEs: "Reel Corto",
    categoryEn: "Social Media Content",
    categoryEs: "Contenido para Redes",
    youtubeUrl: "https://www.youtube.com/embed/7bTJQPwv_zY",
  },
  {
    titleEn: "Property Short",
    titleEs: "Video Corto Inmobiliario",
    categoryEn: "Real Estate Short",
    categoryEs: "Short Inmobiliario",
    youtubeUrl: "https://www.youtube.com/embed/dWVXwI9SBwo",
  },
  {
    titleEn: "Lifestyle Clip",
    titleEs: "Clip de Estilo de Vida",
    categoryEn: "Vertical Video",
    categoryEs: "Video Vertical",
    youtubeUrl: "https://www.youtube.com/embed/OW6NxiDXUkM",
  },
  {
    titleEn: "Vacation Rental Reel",
    titleEs: "Reel de Renta Vacacional",
    categoryEn: "Rental Content",
    categoryEs: "Contenido para Renta",
    youtubeUrl: "https://www.youtube.com/embed/h2uGJLTtwSk",
  },
  {
    titleEn: "Ocean View Short",
    titleEs: "Short Vista al Mar",
    categoryEn: "Real Estate Media",
    categoryEs: "Producción Inmobiliaria",
    youtubeUrl: "https://www.youtube.com/embed/OYW-u5HwLQo",
  },
  {
    titleEn: "Interior Reel",
    titleEs: "Reel de Interiores",
    categoryEn: "Property Video",
    categoryEs: "Video de Propiedad",
    youtubeUrl: "https://www.youtube.com/embed/NxABI1tuvq8",
  },
  {
    titleEn: "Social Media Promo",
    titleEs: "Promo para Redes",
    categoryEn: "Digital Campaign",
    categoryEs: "Campaña Digital",
    youtubeUrl: "https://www.youtube.com/embed/w6xQ8ZapbrY",
  },
  {
    titleEn: "Highlight Reel",
    titleEs: "Reel de Momentos",
    categoryEn: "Short-Form Content",
    categoryEs: "Contenido Corto",
    youtubeUrl: "https://www.youtube.com/embed/eYp5zARP3c0",
  },
];

export default function ShortVideos({ language }: ShortVideosProps) {
  const text =
    language === "en"
      ? {
          eyebrow: "Short-Form Content",
          title: "Videos made for social media",
          description:
            "Vertical videos, reels, and short clips designed for Instagram, Facebook, TikTok, YouTube Shorts, and digital campaigns.",
        }
      : {
          eyebrow: "Contenido Corto",
          title: "Videos hechos para redes sociales",
          description:
            "Videos verticales, reels y clips cortos diseñados para Instagram, Facebook, TikTok, YouTube Shorts y campañas digitales.",
        };

  return (
    <section id="shorts" className="bg-black px-6 py-28 text-white">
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

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {shortVideos.map((video, index) => (
            <motion.article
              key={video.youtubeUrl}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-2 hover:border-white/30"
            >
              <div className="aspect-[9/16] w-full overflow-hidden bg-black">
                <iframe
                  src={video.youtubeUrl}
                  title={language === "en" ? video.titleEn : video.titleEs}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="p-6">
                <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/40">
                  {language === "en" ? video.categoryEn : video.categoryEs}
                </p>

                <h3 className="text-2xl font-bold">
                  {language === "en" ? video.titleEn : video.titleEs}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}