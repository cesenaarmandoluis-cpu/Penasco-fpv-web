export default function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#071018] to-black" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.5em] text-white/40">
          Contacto
        </p>

        <h2 className="text-4xl font-bold md:text-6xl">
          Hablemos de tu proyecto
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
          Cuéntanos qué propiedad, negocio o proyecto quieres destacar. Te
          ayudamos a crear contenido visual profesional para elevar su imagen.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/5210000000000"
            target="_blank"
            className="rounded-full bg-white px-10 py-4 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white/80"
          >
            Escribir por WhatsApp
          </a>

          <a
            href="mailto:contacto@penascofpv.com"
            className="rounded-full border border-white/40 px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
          >
            Enviar correo
          </a>
        </div>
      </div>
    </section>
  );
}