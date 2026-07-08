"use client";

import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    title: "Encántame Towers",
    category: "Condominios de lujo",
    cover: "/portfolio/encantame.png",
    images: [
      "/portfolio/encantame.png",
      "/portfolio/encantame/1.png",
      "/portfolio/encantame/2.png",
      "/portfolio/encantame/3.png",
      "/portfolio/encantame/4.png",
    ],
    description:
      "Producción visual para mostrar amenidades, arquitectura, vistas y estilo de vida frente al mar.",
  },
  {
    title: "Esmeralda Resorts",
    category: "Resort y propiedades vacacionales",
    cover: "/portfolio/esmeralda.png",
    images: ["/portfolio/esmeralda.png"],
    description:
      "Fotografía y video para destacar espacios premium, albercas, interiores y experiencias turísticas.",
  },
  {
    title: "Villa Ensueño",
    category: "Residencia privada",
    cover: "/portfolio/villa-ensueno.png",
    images: [
      "/portfolio/villa-ensueno.png",
      "/portfolio/villa-ensueno/1.png",
      "/portfolio/villa-ensueno/2.png",
      "/portfolio/villa-ensueno/3.png",
      "/portfolio/villa-ensueno/4.png",
      "/portfolio/villa-ensueno/5.png",
      "/portfolio/villa-ensueno/6.png",
    ],
    description:
      "Contenido cinematográfico para presentar una propiedad con elegancia, amplitud y alto impacto visual.",
  },
  {
    title: "Velero 703",
    category: "Condominio vacacional",
    cover: "/portfolio/velero-703.png",
    images: [
      "/portfolio/velero-703.png",
      "/portfolio/velero-703/1.png",
      "/portfolio/velero-703/2.png",
      "/portfolio/velero-703/3.png",
    ],
    description:
      "Fotografía profesional, tomas aéreas y contenido para promoción en redes y plataformas de renta.",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<
    null | (typeof projects)[0]
  >(null);

  const [selectedImage, setSelectedImage] = useState("");

  function openProject(project: (typeof projects)[0]) {
    setSelectedProject(project);
    setSelectedImage(project.images[0]);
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
            Portafolio
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Nuestro trabajo habla por sí solo
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
            Proyectos visuales creados para propiedades, condominios, resorts y
            espacios que buscan destacar con una imagen profesional.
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
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="mb-2 text-sm uppercase tracking-[0.3em] text-white/60">
                    {project.category}
                  </p>

                  <h3 className="text-3xl font-bold">{project.title}</h3>
                </div>
              </div>

              <div className="p-8">
                <p className="leading-7 text-white/60">
                  {project.description}
                </p>

                <button
                  onClick={() => openProject(project)}
                  className="mt-8 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
                >
                  Ver proyecto
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-6 py-10">
          <div className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-[#080808] p-6">
            <button
              onClick={closeProject}
              className="absolute right-6 top-6 z-10 rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-white/80"
            >
              Cerrar
            </button>

            <div className="mb-6 pr-24">
              <p className="text-sm uppercase tracking-[0.4em] text-white/40">
                {selectedProject.category}
              </p>

              <h3 className="mt-3 text-4xl font-bold">
                {selectedProject.title}
              </h3>

              <p className="mt-4 max-w-3xl leading-7 text-white/60">
                {selectedProject.description}
              </p>
            </div>

            <div className="relative h-[520px] overflow-hidden rounded-2xl bg-black">
              <Image
                src={selectedImage}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>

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
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href="#contacto"
                onClick={closeProject}
                className="inline-block rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white/80"
              >
                Cotizar un proyecto similar
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}