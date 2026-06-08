import { clientConfig } from "../data/client.config";
import { Globe, ExternalLink, MessageCircle, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="font-display text-2xl font-light tracking-widest">
                LUMIÈRE
              </div>
              <div className="text-xs tracking-[0.3em] text-rose-gold uppercase font-medium -mt-1">
                Studio
              </div>
            </div>
            <p className="text-ivory/50 font-sans text-sm leading-relaxed">
              {clientConfig.description}
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={clientConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-instagram"
                className="w-9 h-9 rounded-full border border-ivory/20 flex items-center justify-center hover:border-rose-gold hover:text-rose-gold transition-colors"
              >
                <Globe size={15} />
              </a>
              <a
                href={clientConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-facebook"
                className="w-9 h-9 rounded-full border border-ivory/20 flex items-center justify-center hover:border-rose-gold hover:text-rose-gold transition-colors"
              >
                <ExternalLink size={15} />
              </a>
              <a
                href={`https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-whatsapp"
                className="w-9 h-9 rounded-full border border-ivory/20 flex items-center justify-center hover:border-green-400 hover:text-green-400 transition-colors"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-[0.3em] text-rose-gold uppercase font-medium mb-4">
              Nos Services
            </h4>
            <ul className="space-y-2">
              {clientConfig.services.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => {
                      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-ivory/50 hover:text-champagne text-sm font-sans transition-colors text-left"
                  >
                    {s.emoji} {s.category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.3em] text-rose-gold uppercase font-medium mb-4">
              Nous Contacter
            </h4>
            <div className="space-y-3 text-sm font-sans text-ivory/50">
              <p>{clientConfig.address}</p>
              <p>{clientConfig.phone}</p>
              <p>{clientConfig.email}</p>
              <div className="pt-2">
                {clientConfig.hours.map((h, i) => (
                  <div key={i} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-champagne">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ivory/30 text-xs font-sans">
            © {year} Lumière Studio · Tous droits réservés · Tunis, Tunisie
          </p>
          <p className="text-ivory/20 text-xs font-sans flex items-center gap-1">
            Conçu avec <Heart size={10} className="text-rose-gold fill-rose-gold" /> pour les femmes qui méritent le meilleur
          </p>
        </div>
      </div>
    </footer>
  );
}
