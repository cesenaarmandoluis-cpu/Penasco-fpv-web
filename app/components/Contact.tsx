type Language = "en" | "es";

type ContactProps = {
  language: Language;
};

export default function Contact({ language }: ContactProps) {
  const text =
    language === "en"
      ? {
          eyebrow: "Contact",
          title: "Let’s talk about your project",
          description:
            "Tell us what property, business, or project you want to highlight. We help you create professional visual content to elevate its image.",
          whatsapp: "Message us on WhatsApp",
          email: "Send Email",
          location: "Location",
          city: "Puerto Peñasco",
          state: "Sonora, Mexico",
          services: "Services",
          serviceText: "Photo • Video • Drone",
          serviceDesc: "Content for properties and businesses.",
          delivery: "Delivery",
          deliveryText: "High Quality",
          deliveryDesc: "Material ready for web, social media, and promotion.",
        }
      : {
          eyebrow: "Contacto",
          title: "Hablemos de tu proyecto",
          description:
            "Cuéntanos qué propiedad, negocio o proyecto quieres destacar. Te ayudamos a crear contenido visual profesional para elevar su imagen.",
          whatsapp: "Escribir por WhatsApp",
          email: "Enviar correo",
          location: "Ubicación",
          city: "Puerto Peñasco",
          state: "Sonora, México",
          services: "Servicios",
          serviceText: "Foto • Video • Drone",
          serviceDesc: "Contenido para propiedades y negocios.",
          delivery: "Entrega",
          deliveryText: "Alta calidad",
          deliveryDesc: "Material listo para web, redes y promoción.",
        };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#071018] to-black" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.5em] text-white/40">
          {text.eyebrow}
        </p>

        <h2 className="text-4xl font-bold md:text-6xl">{text.title}</h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
          {text.description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/5210000000000"
            target="_blank"
            className="rounded-full bg-white px-10 py-4 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white/80"
          >
            {text.whatsapp}
          </a>

          <a
            href="mailto:contacto@penascofpv.com"
            className="rounded-full border border-white/40 px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
          >
            {text.email}
          </a>
        </div>

        <div className="mt-16 grid gap-6 text-left md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">
              {text.location}
            </p>
            <h3 className="mt-3 text-xl font-semibold">{text.city}</h3>
            <p className="mt-2 text-white/60">{text.state}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">
              {text.services}
            </p>
            <h3 className="mt-3 text-xl font-semibold">{text.serviceText}</h3>
            <p className="mt-2 text-white/60">{text.serviceDesc}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">
              {text.delivery}
            </p>
            <h3 className="mt-3 text-xl font-semibold">{text.deliveryText}</h3>
            <p className="mt-2 text-white/60">{text.deliveryDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}