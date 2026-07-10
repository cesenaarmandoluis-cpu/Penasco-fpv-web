type Language = "en" | "es";

type WhatsAppButtonProps = {
  language: Language;
};

export default function WhatsAppButton({ language }: WhatsAppButtonProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/526381145538"
        target="_blank"
        className="rounded-full bg-green-500 px-6 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-2xl transition hover:scale-105 hover:bg-green-400"
      >
        {language === "en" ? "WhatsApp Quotes" : "WhatsApp Cotizaciones"}
      </a>

      <a
        href="https://wa.me/526381274448"
        target="_blank"
        className="rounded-full border border-white/30 bg-black/80 px-6 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-2xl backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-black"
      >
        {language === "en" ? "WhatsApp Support" : "WhatsApp Atención"}
      </a>
    </div>
  );
}