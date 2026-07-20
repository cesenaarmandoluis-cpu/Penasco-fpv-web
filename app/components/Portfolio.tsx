"use client";

import Image from "next/image";
import { useState } from "react";

type Language = "en" | "es";

type PortfolioProps = {
  language: Language;
};

const projects = [
  {
    title: "Encántame Towers",
    categoryEn: "Luxury Condominiums",
    categoryEs: "Condominios de lujo",
    cover: "/portfolio/encantame.png",
    videos: [],
    images: [
      "/portfolio/encantame.png",
      "/portfolio/encantame/1.png",
      "/portfolio/encantame/2.png",
      "/portfolio/encantame/3.png",
      "/portfolio/encantame/4.png",
    ],
    descriptionEn:
      "Visual production designed to showcase amenities, architecture, ocean views, and luxury lifestyle.",
    descriptionEs:
      "Producción visual para mostrar amenidades, arquitectura, vistas y estilo de vida frente al mar.",
  },
  {
    title: "Esmeralda Resorts",
    categoryEn: "Resort & Vacation Properties",
    categoryEs: "Resort y propiedades vacacionales",
    cover: "/portfolio/esmeralda.png",
    videos: [],
    images: ["/portfolio/esmeralda.png"],
    descriptionEn:
      "Photography and video created to highlight premium spaces, pools, interiors, and vacation experiences.",
    descriptionEs:
      "Fotografía y video para destacar espacios premium, albercas, interiores y experiencias turísticas.",
  },
  {
    title: "Villa Ensueño",
    categoryEn: "Private Residence",
    categoryEs: "Residencia privada",
    cover: "/portfolio/villa-ensueno.png",
    videos: [
      "https://www.youtube.com/embed/ZMm6KuYX_Ec",
      "https://www.youtube.com/embed/8tniKgihqJw",
      "https://www.youtube.com/embed/9IfR4Fbu7_E",
      "https://www.youtube.com/embed/Yn-pRPQfAwM",
      "https://www.youtube.com/embed/4IejwBnUbnw",
    ],
    images: [
      "/portfolio/villa-ensueno.png",
      "/portfolio/villa-ensueno/1.png",
      "/portfolio/villa-ensueno/2.png",
      "/portfolio/villa-ensueno/3.png",
      "/portfolio/villa-ensueno/4.png",
      "/portfolio/villa-ensueno/7.png",
      "/portfolio/villa-ensueno/8.png",
      "/portfolio/villa-ensueno/9.png",
      "/portfolio/villa-ensueno/10.png",
      "/portfolio/villa-ensueno/12.png",
      "/portfolio/villa-ensueno/13.png",
      "/portfolio/villa-ensueno/14.png",
      "/portfolio/villa-ensueno/16.png",
      "/portfolio/villa-ensueno/17.png",
      "/portfolio/villa-ensueno/18.png",
      "/portfolio/villa-ensueno/19.png",
      "/portfolio/villa-ensueno/20.png",
      "/portfolio/villa-ensueno/21.png",
      "/portfolio/villa-ensueno/22.png",
      "/portfolio/villa-ensueno/23.png",
      "/portfolio/villa-ensueno/24.png",
      "/portfolio/villa-ensueno/25.png",
      "/portfolio/villa-ensueno/26.png",
      "/portfolio/villa-ensueno/27.png",
      "/portfolio/villa-ensueno/29.png",
      "/portfolio/villa-ensueno/30.png",
      "/portfolio/villa-ensueno/31.png",
      "/portfolio/villa-ensueno/32.png",
      "/portfolio/villa-ensueno/33.png",
      "/portfolio/villa-ensueno/35.png",
      "/portfolio/villa-ensueno/36.png",
      "/portfolio/villa-ensueno/37.png",
      "/portfolio/villa-ensueno/38.png",
      "/portfolio/villa-ensueno/40.png",
      "/portfolio/villa-ensueno/41.png",
      "/portfolio/villa-ensueno/42.png",
      "/portfolio/villa-ensueno/44.png",
      "/portfolio/villa-ensueno/45.png",
      "/portfolio/villa-ensueno/46.png",
      "/portfolio/villa-ensueno/47.png",
      "/portfolio/villa-ensueno/48.png",
      "/portfolio/villa-ensueno/49.png",
      "/portfolio/villa-ensueno/50.png",
      "/portfolio/villa-ensueno/51.png",
      "/portfolio/villa-ensueno/52.png",
      "/portfolio/villa-ensueno/53.png",
      "/portfolio/villa-ensueno/54.png",
      "/portfolio/villa-ensueno/55.png",
      "/portfolio/villa-ensueno/56.png",
      "/portfolio/villa-ensueno/57.png",
      "/portfolio/villa-ensueno/58.png",
      "/portfolio/villa-ensueno/59.png",
      "/portfolio/villa-ensueno/60.png",
      "/portfolio/villa-ensueno/61 (1).png",
      "/portfolio/villa-ensueno/61 (2).png",
      "/portfolio/villa-ensueno/61 (3).png",
      "/portfolio/villa-ensueno/61 (4).png",
      "/portfolio/villa-ensueno/61 (5).png",
    ],
    descriptionEn:
      "Cinematic content created to present a property with elegance, space, and high visual impact.",
    descriptionEs:
      "Contenido cinematográfico para presentar una propiedad con elegancia, amplitud y alto impacto visual.",
  },
  {
    title: "Velero 703",
    categoryEn: "Vacation Condominium",
    categoryEs: "Condominio vacacional",
    cover: "/portfolio/velero-703.png",
    videos: ["https://www.youtube.com/embed/WjMWbXZyBGs"],
    images: [
      "/portfolio/velero-703.png",
      "/portfolio/velero-703/1.png",
      "/portfolio/velero-703/4.png",
      "/portfolio/velero-703/9.png",
      "/portfolio/velero-703/17.png",
      "/portfolio/velero-703/18.png",
      "/portfolio/velero-703/19.jpg",
      "/portfolio/velero-703/20.jpg",
      "/portfolio/velero-703/21.jpg",
      "/portfolio/velero-703/22.jpg",
      "/portfolio/velero-703/23.jpg",
      "/portfolio/velero-703/24.jpg",
      "/portfolio/velero-703/25.jpg",
      "/portfolio/velero-703/26.jpg",
      "/portfolio/velero-703/27.jpg",
      "/portfolio/velero-703/28.jpg",
      "/portfolio/velero-703/29.jpg",
      "/portfolio/velero-703/30.jpg",
      "/portfolio/velero-703/31.jpg",
      "/portfolio/velero-703/32.jpg",
    ],
    descriptionEn:
      "Professional photography, aerial content, and promotional material for rentals and social media.",
    descriptionEs:
      "Fotografía profesional, tomas aéreas y contenido para promoción en redes y plataformas de renta.",
  },
];

export default function Portfolio({ language }: PortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<
    null | (typeof projects)[0]
  >(null);

  const [selectedImage, setSelectedImage] = useState("");

  const text =
    language === "en"
      ? {
          eyebrow: "Portfolio",
          title: "Our work speaks for itself",
          description:
            "Visual projects created for properties, condos, resorts, and spaces that need to stand out with a professional image.",
          view: "View Project",
          close: "Close",
          photos: "Photos",
          videos: "Videos",
          quote: "Request a Similar Project",
        }
      : {
          eyebrow: "Portafolio",
          title: "Nuestro trabajo habla por sí solo",
          description:
            "Proyectos visuales creados para propiedades, condominios, resorts y espacios que buscan destacar con una imagen profesional.",
          view: "Ver Proyecto",
          close: "Cerrar",
          photos: "Fotos",
          videos: "Videos",
          quote: "Cotizar un Proyecto Similar",
        };

  function openProject(project: (typeof projects)[0]) {
    setSelectedProject(project);
    setSelectedImage(project.images[0] ?? "");
  }

  function closeProject() {
    setSelectedProject(null);
    setSelectedImage("");
  }

  return (
    <section id="portafolio" className="bg-black px-6 py-28 text-white">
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

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-2 hover:border-white/30"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="mb-2 text-sm uppercase tracking-[0.3em] text-white/60">
                    {language === "en"
                      ? project.categoryEn
                      : project.categoryEs}
                  </p>

                  <h3 className="text-3xl font-bold">{project.title}</h3>
                </div>
              </div>

              <div className="p-8">
                <p className="leading-7 text-white/60">
                  {language === "en"
                    ? project.descriptionEn
                    : project.descriptionEs}
                </p>

                <button
                  onClick={() => openProject(project)}
                  className="mt-8 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
                >
                  {text.view}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-4 py-8 md:px-6 md:py-10">
          <div className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-[#080808] p-5 md:p-6">
            <button
              onClick={closeProject}
              className="absolute right-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-white/80"
            >
              {text.close}
            </button>

            <div className="mb-8 pr-24">
              <p className="text-sm uppercase tracking-[0.4em] text-white/40">
                {language === "en"
                  ? selectedProject.categoryEn
                  : selectedProject.categoryEs}
              </p>

              <h3 className="mt-3 text-3xl font-bold md:text-4xl">
                {selectedProject.title}
              </h3>

              <p className="mt-4 max-w-3xl leading-7 text-white/60">
                {language === "en"
                  ? selectedProject.descriptionEn
                  : selectedProject.descriptionEs}
              </p>
            </div>

            {selectedProject.videos.length > 0 && (
              <div className="mb-10">
                <h4 className="mb-4 text-xl font-bold">{text.videos}</h4>

                <div className="grid gap-6 md:grid-cols-2">
                  {selectedProject.videos.map((video) => (
                    <div
                      key={video}
                      className="aspect-video w-full overflow-hidden rounded-2xl bg-black"
                    >
                      <iframe
                        src={video}
                        title={selectedProject.title}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 className="mb-4 text-xl font-bold">{text.photos}</h4>

              {selectedImage && (
                <div className="relative h-[320px] overflow-hidden rounded-2xl bg-black md:h-[520px]">
                  <Image
                    src={selectedImage}
                    alt={selectedProject.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
                {selectedProject.images.map((image) => (
                  <button
                    key={image}
                    onClick={() => setSelectedImage(image)}
                    className={`relative h-28 overflow-hidden rounded-xl border transition ${
                      selectedImage === image
                        ? "border-white"
                        : "border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={selectedProject.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 20vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <a
                href="#contacto"
                onClick={closeProject}
                className="inline-block rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white/80"
              >
                {text.quote}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}