import { clientConfig } from "../data/client.config";
import { MapPin, Clock, Phone, Globe, ExternalLink, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-ivory">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-rose-gold" />
            <span className="text-rose-gold text-xs tracking-[0.4em] font-sans uppercase font-medium">
              Nous Trouver
            </span>
            <div className="h-px w-12 bg-rose-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal mb-4">
            Contact & Accès
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info Column */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-gold/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-rose-gold" />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-charcoal mb-1">Adresse</h3>
                <p className="text-charcoal/60 font-sans text-sm leading-relaxed">
                  {clientConfig.address}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-gold/10 flex items-center justify-center flex-shrink-0">
                <Clock size={18} className="text-rose-gold" />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-charcoal mb-2">Horaires</h3>
                <div className="space-y-1">
                  {clientConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between gap-6 text-sm font-sans">
                      <span className="text-charcoal/60">{h.day}</span>
                      <span className="text-charcoal font-medium">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Phone + WhatsApp */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-gold/10 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-rose-gold" />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-charcoal mb-2">Contact</h3>
                <a
                  href={`tel:${clientConfig.phone.replace(/\s/g, "")}`}
                  id="contact-phone-link"
                  className="block text-charcoal/70 hover:text-rose-gold font-sans text-sm transition-colors mb-1"
                >
                  {clientConfig.phone}
                </a>
                <a
                  href={`mailto:${clientConfig.email}`}
                  id="contact-email-link"
                  className="block text-charcoal/70 hover:text-rose-gold font-sans text-sm transition-colors"
                >
                  {clientConfig.email}
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 pt-2">
              <a
                href={clientConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-instagram"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-champagne/50 text-charcoal/70 hover:text-rose-gold hover:border-rose-gold/40 transition-all text-sm font-sans"
              >
                <Globe size={15} />
                Instagram
              </a>
              <a
                href={clientConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-facebook"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-champagne/50 text-charcoal/70 hover:text-rose-gold hover:border-rose-gold/40 transition-all text-sm font-sans"
              >
                <ExternalLink size={15} />
                Facebook
              </a>
              <a
                href={`https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-green-600 text-white transition-all text-sm font-medium font-sans hover:bg-green-700"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden border border-champagne/30 h-80 md:h-full min-h-64 bg-champagne/20 flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin size={40} className="text-rose-gold mx-auto mb-4 opacity-60" />
              <p className="text-charcoal/50 font-sans text-sm">
                {clientConfig.address}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clientConfig.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-maps-link"
                className="mt-4 inline-flex items-center gap-2 text-rose-gold text-sm font-medium hover:underline"
              >
                <MapPin size={13} />
                Ouvrir dans Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
