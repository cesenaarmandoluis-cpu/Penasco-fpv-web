type Language = "en" | "es";

type ServicesProps = {
  language: Language;
};

const services = [
  {
    icon: "📸",
    titleEn: "Professional Photography",
    titleEs: "Fotografía Profesional",
    descriptionEn:
      "High-quality images for homes, condos, hotels, resorts, and vacation properties.",
    descriptionEs:
      "Imágenes de alta calidad para casas, condominios, hoteles, resorts y propiedades vacacionales.",
  },
  {
    icon: "🚁",
    titleEn: "Aerial Drone & FPV",
    titleEs: "Drone Aéreo y FPV",
    descriptionEn:
      "Cinematic aerial shots to showcase location, views, amenities, and surroundings.",
    descriptionEs:
      "Tomas aéreas cinematográficas para mostrar ubicación, vistas, amenidades y entorno.",
  },
  {
    icon: "🎥",
    titleEn: "Cinematic Video",
    titleEs: "Video Cinematográfico",
    descriptionEn:
      "Professional videos for properties, developments, businesses, and visual campaigns.",
    descriptionEs:
      "Videos profesionales para promocionar propiedades, desarrollos, negocios y proyectos.",
  },
  {
    icon: "🌐",
    titleEn: "360° Virtual Tours",
    titleEs: "Recorridos 360°",
    descriptionEn:
      "Immersive virtual experiences that allow clients to explore a property from anywhere.",
    descriptionEs:
      "Experiencias virtuales para que los clientes recorran una propiedad desde cualquier lugar.",
  },
  {
    icon: "🏨",
    titleEn: "Hotels & Resorts",
    titleEs: "Hoteles y Resorts",
    descriptionEn:
      "Premium visual content for rooms, amenities, restaurants, and hospitality experiences.",
    descriptionEs:
      "Contenido visual premium para destacar habitaciones, amenidades, restaurantes y experiencias.",
  },
  {
    icon: "📱",
    titleEn: "Social Media Content",
    titleEs: "Contenido para Redes",
    descriptionEn:
      "Reels, vertical videos, and optimized content for Facebook, Instagram, TikTok, and ads.",
    descriptionEs:
      "Reels, videos verticales y material optimizado para Facebook, Instagram, TikTok y campañas.",
  },
];

export default function Services({ language }: ServicesProps) {
  const text =
    language === "en"
      ? {
          eyebrow: "Our Services",
          title: "Visual solutions that sell",
          description:
            "We create professional content for properties, hotels, businesses, and projects that need to stand out with high-impact visuals.",
        }
      : {
          eyebrow: "Nuestros Servicios",
          title: "Soluciones visuales que venden",
          description:
            "Creamos contenido profesional para propiedades, hoteles, negocios y proyectos que necesitan destacar con una imagen de alto impacto.",
        };

  return (
    <section id="servicios" className="bg-[#050505] px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.5em] text-white/40">
            {text.eyebrow}
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">{text.title}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
            {text.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.titleEn}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.07]"
            >
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-3xl transition duration-300 group-hover:scale-110">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {language === "en" ? service.titleEn : service.titleEs}
              </h3>

              <p className="mt-4 leading-7 text-white/60">
                {language === "en"
                  ? service.descriptionEn
                  : service.descriptionEs}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}