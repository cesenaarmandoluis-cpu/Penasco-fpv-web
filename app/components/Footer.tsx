type Language = "en" | "es";

type FooterProps = {
  language: Language;
};

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div>
          <p className="font-bold tracking-[0.3em]">PEÑASCO FPV</p>
          <p className="mt-2 text-sm text-white/40">
            Luxury Real Estate Media
          </p>
        </div>

        <p className="text-sm text-white/40">
          © 2026 PEÑASCO FPV.{" "}
          {language === "en"
            ? "All rights reserved."
            : "Todos los derechos reservados."}
        </p>
      </div>
    </footer>
  );
}