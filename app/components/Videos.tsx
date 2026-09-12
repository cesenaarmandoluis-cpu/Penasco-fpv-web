"use client";

import { motion } from "framer-motion";

type Language = "en" | "es";

type VideosProps = {
  language: Language;
};

const videos = [

  {
    titleEn: "Sonoran Star 2G102 | Oceanfront Resort Experience",
    titleEs: "Sonoran Star 2G102 | Experiencia Frente al Mar",
    categoryEn: "Resort Lifestyle Video",
    categoryEs: "Video de Estilo Resort",
    youtubeUrl: "https://www.youtube.com/embed/D7W5pwOXPwg",
    descriptionEn:
      "A cinematic resort lifestyle video showcasing Sonoran Star 2G102, ocean views, pools, common areas, dining, fitness amenities, and the vacation rental experience.",
    descriptionEs:
      "Video cinematográfico de estilo resort que muestra Sonoran Star 2G102, vistas al mar, albercas, áreas comunes, restaurante, gimnasio y la experiencia de renta vacacional.",
  },
  {
    titleEn: "Sonoran Star 2G102 | Interior Highlights",
    titleEs: "Sonoran Star 2G102 | Detalles del Interior",
    categoryEn: "Interior Property Video",
    categoryEs: "Video Interior de Propiedad",
    youtubeUrl: "https://www.youtube.com/embed/JU28BCJQPgw",
    descriptionEn:
      "A cinematic interior video created to showcase the design, comfort, natural light, and living spaces of Sonoran Star 2G102.",
    descriptionEs:
      "Video cinematográfico interior creado para mostrar el diseño, comodidad, luz natural y espacios de Sonoran Star 2G102.",
  },
  {
    titleEn: "Sonoran Star 2G102 | Condo Walkthrough",
    titleEs: "Sonoran Star 2G102 | Recorrido del Condo",
    categoryEn: "Vacation Rental Video",
    categoryEs: "Video de Renta Vacacional",
    youtubeUrl: "https://www.youtube.com/embed/G87IIliE9nk",
    descriptionEn:
      "A clean walkthrough video focused on the interiors, layout, and vacation rental experience of Sonoran Star 2G102.",
    descriptionEs:
      "Recorrido limpio enfocado en los interiores, distribución y experiencia de renta vacacional de Sonoran Star 2G102.",
  },

  // aquí abajo siguen los demás videos
  {
  titleEn: "Sonoran Star 2G102 | Oceanfront Resort Experience",
  titleEs: "Sonoran Star 2G102 | Experiencia Frente al Mar",
  categoryEn: "Resort Lifestyle Video",
  categoryEs: "Video de Estilo Resort",
  youtubeUrl: "https://www.youtube.com/embed/D7W5pwOXPwg",
  descriptionEn:
    "A cinematic resort lifestyle video showcasing Sonoran Star 2G102, ocean views, pools, common areas, dining, fitness amenities, and the vacation rental experience.",
  descriptionEs:
    "Video cinematográfico de estilo resort que muestra Sonoran Star 2G102, vistas al mar, albercas, áreas comunes, restaurante, gimnasio y la experiencia de renta vacacional.",
},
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
  },{
  titleEn: "Hacienda de Peñasco",
  titleEs: "Hacienda de Peñasco",
  categoryEn: "Vacation Rental Video",
  categoryEs: "Video de Renta Vacacional",
  youtubeUrl: "https://www.youtube.com/embed/1Pqc-zSGpP4",
  descriptionEn:
    "Professional video content created to showcase Hacienda de Peñasco, its interiors, amenities, views, and vacation rental experience.",
  descriptionEs:
    "Contenido de video profesional creado para mostrar Hacienda de Peñasco, sus interiores, amenidades, vistas y experiencia de renta vacacional.",
},
{
  titleEn: "Hacienda Property Tour",
  titleEs: "Recorrido Hacienda",
  categoryEn: "Real Estate Media",
  categoryEs: "Producción Inmobiliaria",
  youtubeUrl: "https://www.youtube.com/embed/pnOaenb33s8",
  descriptionEn:
    "A visual tour designed to present the property with a clean, elegant, and cinematic style.",
  descriptionEs:
    "Recorrido visual diseñado para presentar la propiedad con un estilo limpio, elegante y cinematográfico.",
},
{
  titleEn: "Hacienda Interior Video",
  titleEs: "Video de Interiores Hacienda",
  categoryEn: "Property Video",
  categoryEs: "Video de Propiedad",
  youtubeUrl: "https://www.youtube.com/embed/F3z87QTLONw",
  descriptionEn:
    "Interior video focused on spaces, comfort, design, lighting, and guest experience.",
  descriptionEs:
    "Video de interiores enfocado en espacios, comodidad, diseño, iluminación y experiencia del huésped.",
},
{
  titleEn: "Hacienda Amenities",
  titleEs: "Amenidades Hacienda",
  categoryEn: "Vacation Rental Content",
  categoryEs: "Contenido para Renta Vacacional",
  youtubeUrl: "https://www.youtube.com/embed/LOMpwsDXCIo",
  descriptionEn:
    "Video content created to highlight amenities, lifestyle, and the property experience.",
  descriptionEs:
    "Contenido de video creado para destacar amenidades, estilo de vida y experiencia de la propiedad.",
},
{
  titleEn: "Hacienda Lifestyle",
  titleEs: "Estilo de Vida Hacienda",
  categoryEn: "Social Media Content",
  categoryEs: "Contenido para Redes",
  youtubeUrl: "https://www.youtube.com/embed/fRYmfzOIgj8",
  descriptionEn:
    "Cinematic content ideal for websites, social media, rental promotion, and digital campaigns.",
  descriptionEs:
    "Contenido cinematográfico ideal para página web, redes sociales, promoción de renta y campañas digitales.",
},
{
  titleEn: "Hacienda Highlights",
  titleEs: "Momentos Destacados Hacienda",
  categoryEn: "Promotional Video",
  categoryEs: "Video Promocional",
  youtubeUrl: "https://www.youtube.com/embed/cyxuGr5uDyw",
  descriptionEn:
    "A promotional video focused on the strongest visual selling points of the property.",
  descriptionEs:
    "Video promocional enfocado en los puntos visuales más fuertes de la propiedad.",
},
{
  titleEn: "Hacienda Cinematic Tour",
  titleEs: "Tour Cinematográfico Hacienda",
  categoryEn: "Cinematic Video",
  categoryEs: "Video Cinematográfico",
  youtubeUrl: "https://www.youtube.com/embed/3jVG6U0nVzg",
  descriptionEn:
    "Cinematic production created to present the property with elegance and high visual impact.",
  descriptionEs:
    "Producción cinematográfica creada para presentar la propiedad con elegancia y alto impacto visual.",
},
{
  titleEn: "Hacienda Rental Promo",
  titleEs: "Promo de Renta Hacienda",
  categoryEn: "Rental Marketing",
  categoryEs: "Marketing para Rentas",
  youtubeUrl: "https://www.youtube.com/embed/Teviptveysw",
  descriptionEn:
    "Video content made to support vacation rental marketing across digital platforms.",
  descriptionEs:
    "Contenido de video creado para apoyar el marketing de renta vacacional en plataformas digitales.",
},
{
  titleEn: "Hacienda Social Video",
  titleEs: "Video Social Hacienda",
  categoryEn: "Digital Campaign",
  categoryEs: "Campaña Digital",
  youtubeUrl: "https://www.youtube.com/embed/K9FTxJXdcdo",
  descriptionEn:
    "Video content ready for social media promotion, campaigns, and online visibility.",
  descriptionEs:
    "Contenido de video listo para promoción en redes sociales, campañas y visibilidad en línea.",
},
{
  titleEn: "Esmeralda Resorts",
  titleEs: "Esmeralda Resorts",
  categoryEn: "Resort & Vacation Property",
  categoryEs: "Resort y Propiedad Vacacional",
  youtubeUrl: "https://www.youtube.com/embed/L7fjIT1P1EU",
  descriptionEn:
    "Professional video content created to showcase Esmeralda Resorts, its spaces, ocean views, amenities, and vacation lifestyle.",
  descriptionEs:
    "Contenido de video profesional creado para mostrar Esmeralda Resorts, sus espacios, vistas al mar, amenidades y estilo de vida vacacional.",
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
              key={`${video.youtubeUrl}-${index}`}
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