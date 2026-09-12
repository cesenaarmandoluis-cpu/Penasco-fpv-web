"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type Language = "en" | "es";

type PortfolioProps = {
  language: Language;
};

type Project = {
  title: string;
  categoryEn: string;
  categoryEs: string;
  cover: string;
  videos: string[];
  images: string[];
  descriptionEn: string;
  descriptionEs: string;
};

const projects: Project[] = [
  {
  title: "Sonoran Star 2G102",
  categoryEn: "Beachfront Vacation Property",
  categoryEs: "Propiedad vacacional frente al mar",
  cover: "/portfolio/sonoran-star-2g102/1.png",
  videos: [],
  images: [
    "/portfolio/sonoran-star-2g102/1.png",
    "/portfolio/sonoran-star-2g102/2.png",
    "/portfolio/sonoran-star-2g102/3.png",
    "/portfolio/sonoran-star-2g102/4.png",
    "/portfolio/sonoran-star-2g102/5.png",
    "/portfolio/sonoran-star-2g102/6.png",
    "/portfolio/sonoran-star-2g102/7.png",
    "/portfolio/sonoran-star-2g102/8.png",
    "/portfolio/sonoran-star-2g102/9.png",
    "/portfolio/sonoran-star-2g102/10.png",
    "/portfolio/sonoran-star-2g102/11.png",
    "/portfolio/sonoran-star-2g102/12.png",
    "/portfolio/sonoran-star-2g102/13.png",
    "/portfolio/sonoran-star-2g102/14.png",
    "/portfolio/sonoran-star-2g102/15.png",
    "/portfolio/sonoran-star-2g102/16.png",
    "/portfolio/sonoran-star-2g102/17.png",
    "/portfolio/sonoran-star-2g102/18.png",
    "/portfolio/sonoran-star-2g102/19.png",
    "/portfolio/sonoran-star-2g102/20.jpg",
    "/portfolio/sonoran-star-2g102/21.jpg",
    "/portfolio/sonoran-star-2g102/22.jpg",
    "/portfolio/sonoran-star-2g102/23.png",
    "/portfolio/sonoran-star-2g102/24.png",
    "/portfolio/sonoran-star-2g102/25.png",
    "/portfolio/sonoran-star-2g102/26.png",
  ],
  descriptionEn:
    "Professional photography and visual content created to showcase Sonoran Star 2G102, its interiors, ocean views, amenities, and vacation rental experience.",
  descriptionEs:
    "Fotografía profesional y contenido visual creado para mostrar Sonoran Star 2G102, sus interiores, vistas al mar, amenidades y experiencia de renta vacacional.",
},
  {
    title: "Sonoran Star 1202 & 404",
    categoryEn: "Beachfront Vacation Property",
    categoryEs: "Propiedad vacacional frente al mar",
    cover: "/portfolio/sonoran-star/2.png",
    videos: [],
    images: [
      "/portfolio/sonoran-star/2.png",
      "/portfolio/sonoran-star/3.png",
      "/portfolio/sonoran-star/4.png",
      "/portfolio/sonoran-star/5.png",
      "/portfolio/sonoran-star/6.png",
      "/portfolio/sonoran-star/7.png",
      "/portfolio/sonoran-star/8.png",
      "/portfolio/sonoran-star/9.png",
      "/portfolio/sonoran-star/10.png",
      "/portfolio/sonoran-star/11.png",
      "/portfolio/sonoran-star/12.png",
      "/portfolio/sonoran-star/13.png",
      "/portfolio/sonoran-star/14.png",
      "/portfolio/sonoran-star/15.png",
      "/portfolio/sonoran-star/16.png",
      "/portfolio/sonoran-star/17.png",
      "/portfolio/sonoran-star/18.png",
      "/portfolio/sonoran-star/19.png",
      "/portfolio/sonoran-star/20.png",
      "/portfolio/sonoran-star/21.png",
      "/portfolio/sonoran-star/22.png",
      "/portfolio/sonoran-star/23.png",
    ],
    descriptionEn:
      "Professional photography and video content created to showcase Sonoran Star, its beachfront location, interiors, amenities, and vacation rental experience.",
    descriptionEs:
      "Fotografía profesional y contenido en video creado para mostrar Sonoran Star, su ubicación frente al mar, interiores, amenidades y experiencia de renta vacacional.",
  },
  {
    title: " Encantame - Velero 703",
    categoryEn: "Vacation Rental",
    categoryEs: "Renta vacacional",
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

  {
    title: "Esmeralda Resorts",
    categoryEn: "Resort & Vacation Properties",
    categoryEs: "Resort y propiedades vacacionales",
    cover: "/portfolio/esmeralda/1.png",
    videos: [],
    images: [
      "/portfolio/esmeralda/1.png",
      "/portfolio/esmeralda/2.png",
      "/portfolio/esmeralda/3.png",
      "/portfolio/esmeralda/4.png",
      "/portfolio/esmeralda/5.png",
      "/portfolio/esmeralda/6.png",
      "/portfolio/esmeralda/7.png",
      "/portfolio/esmeralda/8.png",
      "/portfolio/esmeralda/9.png",
      "/portfolio/esmeralda/10.png",
      "/portfolio/esmeralda/11.png",
      "/portfolio/esmeralda/12.png",
      "/portfolio/esmeralda/13.png",
      "/portfolio/esmeralda/14.png",
      "/portfolio/esmeralda/15.png",
      "/portfolio/esmeralda/16.png",
      "/portfolio/esmeralda/17.png",
      "/portfolio/esmeralda/18.png",
      "/portfolio/esmeralda/19.png",
      "/portfolio/esmeralda/20.png",
      "/portfolio/esmeralda/21.png",
      "/portfolio/esmeralda/22.png",
      "/portfolio/esmeralda/23.png",
      "/portfolio/esmeralda/24.png",
      "/portfolio/esmeralda/25.png",
      "/portfolio/esmeralda/26.png",
      "/portfolio/esmeralda/27.png",
      "/portfolio/esmeralda/28.png",
      "/portfolio/esmeralda/29.png",
      "/portfolio/esmeralda/30.png",
      "/portfolio/esmeralda/31.png",
      "/portfolio/esmeralda/32.png",
      "/portfolio/esmeralda/33.png",
      "/portfolio/esmeralda/34.png",
      "/portfolio/esmeralda/35.png",
      "/portfolio/esmeralda/36.png",
      "/portfolio/esmeralda/37.png",
      "/portfolio/esmeralda/38.png",
      "/portfolio/esmeralda/39.png",
      "/portfolio/esmeralda/40.png",
      "/portfolio/esmeralda/41.png",
      "/portfolio/esmeralda/42.png",
      "/portfolio/esmeralda/43.png",
      "/portfolio/esmeralda/44.png",
      "/portfolio/esmeralda/45.png",
      "/portfolio/esmeralda/46.png",
    ],
    descriptionEn:
      "Photography and video created to highlight premium spaces, pools, interiors, ocean views, and vacation experiences.",
    descriptionEs:
      "Fotografía y video para destacar espacios premium, albercas, interiores, vistas al mar y experiencias turísticas.",
  },
  {
    title: "Sonoran Sky",
    categoryEn: "Beachfront Resort Property",
    categoryEs: "Propiedad tipo resort frente al mar",
    cover: "/portfolio/sonoran-sky/1.png",
    videos: [],
    images: [
      "/portfolio/sonoran-sky/1.png",
      "/portfolio/sonoran-sky/2.png",
      "/portfolio/sonoran-sky/3.png",
      "/portfolio/sonoran-sky/4.png",
      "/portfolio/sonoran-sky/5.png",
      "/portfolio/sonoran-sky/6.png",
      "/portfolio/sonoran-sky/7.png",
      "/portfolio/sonoran-sky/8.png",
      "/portfolio/sonoran-sky/9.png",
      "/portfolio/sonoran-sky/10.png",
    ],
    descriptionEn:
      "Professional photography and video content created to highlight Sonoran Sky, ocean views, interiors, amenities, and the resort vacation experience.",
    descriptionEs:
      "Fotografía profesional y contenido en video creado para destacar Sonoran Sky, vistas al mar, interiores, amenidades y experiencia vacacional tipo resort.",
  },
  
  {
    title: "Hacienda de Peñasco",
    categoryEn: "Vacation Rental Property",
    categoryEs: "Propiedad de renta vacacional",
    cover: "/portfolio/hacienda-de-penasco/1.png",
    videos: [
      "https://www.youtube.com/embed/1Pqc-zSGpP4",
      "https://www.youtube.com/embed/pnOaenb33s8",
      "https://www.youtube.com/embed/F3z87QTLONw",
      "https://www.youtube.com/embed/LOMpwsDXCIo",
      "https://www.youtube.com/embed/fRYmfzOIgj8",
      "https://www.youtube.com/embed/cyxuGr5uDyw",
      "https://www.youtube.com/embed/3jVG6U0nVzg",
      "https://www.youtube.com/embed/Teviptveysw",
      "https://www.youtube.com/embed/K9FTxJXdcdo",
    ],
    images: [
      "/portfolio/hacienda-de-penasco/1.png",
      "/portfolio/hacienda-de-penasco/2.png",
      "/portfolio/hacienda-de-penasco/3.png",
      "/portfolio/hacienda-de-penasco/4.png",
      "/portfolio/hacienda-de-penasco/5.png",
      "/portfolio/hacienda-de-penasco/6.png",
      "/portfolio/hacienda-de-penasco/7.png",
      "/portfolio/hacienda-de-penasco/8.png",
      "/portfolio/hacienda-de-penasco/9.png",
      "/portfolio/hacienda-de-penasco/10.png",
      "/portfolio/hacienda-de-penasco/11.png",
      "/portfolio/hacienda-de-penasco/12.png",
      "/portfolio/hacienda-de-penasco/13.png",
      "/portfolio/hacienda-de-penasco/14.png",
      "/portfolio/hacienda-de-penasco/15.png",
      "/portfolio/hacienda-de-penasco/16.png",
      "/portfolio/hacienda-de-penasco/17.png",
      "/portfolio/hacienda-de-penasco/18.png",
      "/portfolio/hacienda-de-penasco/19.png",
      "/portfolio/hacienda-de-penasco/20.png",
      "/portfolio/hacienda-de-penasco/21.png",
      "/portfolio/hacienda-de-penasco/22.png",
      "/portfolio/hacienda-de-penasco/23.png",
      "/portfolio/hacienda-de-penasco/24.png",
      "/portfolio/hacienda-de-penasco/25.png",
      "/portfolio/hacienda-de-penasco/26.png",
      "/portfolio/hacienda-de-penasco/27.png",
      "/portfolio/hacienda-de-penasco/28.png",
      "/portfolio/hacienda-de-penasco/29.png",
      "/portfolio/hacienda-de-penasco/30.png",
      "/portfolio/hacienda-de-penasco/31.png",
      "/portfolio/hacienda-de-penasco/32.png",
      "/portfolio/hacienda-de-penasco/33.png",
      "/portfolio/hacienda-de-penasco/34.png",
      "/portfolio/hacienda-de-penasco/35.png",
      "/portfolio/hacienda-de-penasco/36.png",
      "/portfolio/hacienda-de-penasco/37.png",
    ],
    descriptionEn:
      "Professional photography and video content created to showcase the property, interiors, amenities, views, and vacation rental experience.",
    descriptionEs:
      "Fotografía profesional y contenido en video creado para mostrar la propiedad, interiores, amenidades, vistas y la experiencia de renta vacacional.",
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
    ],
    descriptionEn:
      "Luxury visual production created to present a private residence with elegance, scale, and high-end cinematic detail.",
    descriptionEs:
      "Producción visual de lujo creada para presentar una residencia privada con elegancia, amplitud y detalle cinematográfico.",
  },
  
];

export default function Portfolio({ language }: PortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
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
            "Proyectos visuales creados para propiedades, condominios, resorts y espacios que necesitan destacar con una imagen profesional.",
          view: "Ver Proyecto",
          close: "Cerrar",
          photos: "Fotos",
          videos: "Videos",
          quote: "Solicitar un Proyecto Similar",
        };

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setSelectedImage(project.images[0] ?? "");
  };

  const closeProject = () => {
    setSelectedProject(null);
    setSelectedImage("");
  };

  return (
    <>
      <section id="portafolio" className="bg-black px-6 py-28 text-white">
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

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
              >
                <div className="relative h-[360px] overflow-hidden bg-black">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-8">
                  <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
                    {language === "en"
                      ? project.categoryEn
                      : project.categoryEs}
                  </p>

                  <h3 className="text-3xl font-bold">{project.title}</h3>

                  <p className="mt-4 leading-7 text-white/60">
                    {language === "en"
                      ? project.descriptionEn
                      : project.descriptionEs}
                  </p>

                  <button
                    onClick={() => openProject(project)}
                    className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-black"
                  >
                    {text.view}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/90 px-4 py-10 text-white backdrop-blur-md">
          <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-[#080808] p-6 md:p-10">
            <div className="mb-8 flex items-start justify-between gap-6">
              <div>
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
                  {language === "en"
                    ? selectedProject.categoryEn
                    : selectedProject.categoryEs}
                </p>

                <h3 className="text-4xl font-bold md:text-6xl">
                  {selectedProject.title}
                </h3>

                <p className="mt-5 max-w-3xl leading-8 text-white/60">
                  {language === "en"
                    ? selectedProject.descriptionEn
                    : selectedProject.descriptionEs}
                </p>
              </div>

              <button
                onClick={closeProject}
                className="rounded-full border border-white/20 px-5 py-3 text-sm uppercase tracking-[0.2em] transition hover:bg-white hover:text-black"
              >
                {text.close}
              </button>
            </div>

            {selectedProject.videos.length > 0 && (
              <div className="mb-12">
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

            {selectedProject.images.length > 0 && (
              <div>
                <h4 className="mb-4 text-xl font-bold">{text.photos}</h4>

                {selectedImage && (
                  <div className="relative flex h-[75vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-black">
                    <Image
                      src={selectedImage}
                      alt={selectedProject.title}
                      fill
                      sizes="100vw"
                      className="object-contain"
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
                          : "border-white/10 hover:border-white/40"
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
            )}

            <a
              href="#contacto"
              onClick={closeProject}
              className="mt-10 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-[0.25em] text-black transition hover:bg-white/80"
            >
              {text.quote}
            </a>
          </div>
        </div>
      )}
    </>
  );
}