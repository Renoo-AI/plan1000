import { clientConfig } from "../data/client.config";
import { Phone, ArrowDown } from "lucide-react";
import heroImg from "../assets/lumiere_hero.png";

export default function Hero() {
  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const waUrl = `https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    clientConfig.whatsappMessage
  )}`;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Lumière Studio — Institut de Beauté"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6 animate-fade-in">
            <div className="h-px w-12 bg-rose-gold" />
            <span className="text-champagne text-xs tracking-[0.4em] font-sans uppercase font-medium">
              Institut de Beauté · Tunis
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl text-ivory leading-none mb-4 animate-slide-up">
            La beauté,
            <br />
            <em className="text-champagne italic font-light">à votre rythme.</em>
          </h1>

          {/* Sub-headline */}
          <p className="text-ivory/80 text-lg md:text-xl font-sans font-light leading-relaxed mb-10 max-w-lg animate-slide-up animation-delay-100">
            Épilation · Soins Visage · Onglerie · Maquillage · Massage.
            <br />
            Réservez votre rendez-vous en ligne, <strong className="text-champagne font-normal">en 30 secondes.</strong>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up animation-delay-200">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-book-whatsapp"
              className="flex items-center justify-center gap-3 bg-rose-gold text-ivory text-sm font-sans font-medium tracking-wider px-8 py-4 rounded-full hover:bg-champagne hover:text-charcoal transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              <Phone size={16} className="group-hover:rotate-12 transition-transform" />
              Réserver via WhatsApp
            </a>
            <button
              onClick={() => {
                const el = document.getElementById("booking");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              id="hero-book-form"
              className="flex items-center justify-center gap-3 border border-ivory/50 text-ivory text-sm font-sans font-medium tracking-wider px-8 py-4 rounded-full hover:bg-ivory/10 transition-all duration-300"
            >
              Formulaire de réservation
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-10 animate-slide-up animation-delay-300">
            {[
              { label: "5★", sub: "Note Google" },
              { label: "500+", sub: "Clientes satisfaites" },
              { label: "5 ans", sub: "D'expérience" },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <div className="text-champagne font-display text-xl font-medium">{badge.label}</div>
                <div className="text-ivory/60 text-xs font-sans tracking-wide">{badge.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory/60 hover:text-champagne transition-colors animate-bounce-slow"
        aria-label="Défiler vers les services"
        id="hero-scroll-btn"
      >
        <span className="text-xs tracking-widest font-sans uppercase">Découvrir</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
