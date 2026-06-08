import { useState } from "react";
import { clientConfig } from "../data/client.config";
import { Clock, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("epilation");
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const activeService = clientConfig.services.find(
    (s) => s.id === activeCategory
  );

  const handleBook = (serviceName: string) => {
    const msg = encodeURIComponent(
      `${clientConfig.whatsappMessage}${serviceName}`
    );
    const url = `https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}?text=${msg}`;
    window.open(url, "_blank");
  };

  return (
    <section id="services" className="py-24 bg-ivory">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-rose-gold" />
            <span className="text-rose-gold text-xs tracking-[0.4em] font-sans uppercase font-medium">
              Nos Soins
            </span>
            <div className="h-px w-12 bg-rose-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal mb-4">
            Services & Tarifs
          </h2>
          <p className="text-charcoal/60 font-sans text-base max-w-xl mx-auto leading-relaxed">
            Tous nos tarifs sont affichés ici — transparence totale. Réservez
            directement votre soin via WhatsApp.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {clientConfig.services.map((service) => (
            <button
              key={service.id}
              onClick={() => {
                setActiveCategory(service.id);
                setExpandedItem(null);
              }}
              id={`tab-${service.id}`}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-sans font-medium tracking-wide transition-all duration-300 ${
                activeCategory === service.id
                  ? "bg-rose-gold text-ivory shadow-md scale-105"
                  : "bg-white text-charcoal/70 hover:bg-champagne/30 border border-champagne/40"
              }`}
            >
              <span>{service.emoji}</span>
              {service.category}
            </button>
          ))}
        </div>

        {/* Service List */}
        {activeService && (
          <div className="grid gap-3 max-w-2xl mx-auto">
            {activeService.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-champagne/30 overflow-hidden hover:border-rose-gold/40 hover:shadow-md transition-all duration-300"
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() =>
                    setExpandedItem(
                      expandedItem === `${activeCategory}-${idx}`
                        ? null
                        : `${activeCategory}-${idx}`
                    )
                  }
                  id={`service-item-${activeCategory}-${idx}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-sans font-medium text-charcoal">
                        {item.name}
                      </span>
                      <span className="text-rose-gold font-display text-xl font-medium ml-4">
                        {item.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-charcoal/50 text-xs">
                      <Clock size={11} />
                      <span>{item.duration}</span>
                    </div>
                  </div>
                  <div className="ml-4 text-charcoal/40">
                    {expandedItem === `${activeCategory}-${idx}` ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </div>
                </button>

                {/* Expanded booking row */}
                {expandedItem === `${activeCategory}-${idx}` && (
                  <div className="px-5 pb-4 border-t border-champagne/20 pt-3 flex items-center justify-between animate-fade-in">
                    <p className="text-charcoal/50 text-sm">
                      Prêt(e) à réserver ce soin ?
                    </p>
                    <button
                      onClick={() => handleBook(item.name)}
                      id={`book-${activeCategory}-${idx}`}
                      className="flex items-center gap-2 bg-green-600 text-white text-xs font-sans font-medium px-4 py-2 rounded-full hover:bg-green-700 transition-colors"
                    >
                      <MessageCircle size={13} />
                      Réserver
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Forfait Mariée CTA */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-rose-gold/10 to-champagne/20 rounded-3xl p-8 border border-rose-gold/20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-gold/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <span className="text-2xl mb-3 block">💍</span>
            <h3 className="font-display text-2xl text-charcoal mb-1">
              {clientConfig.forfaitMariee.name}
            </h3>
            <p className="text-charcoal/60 font-sans text-sm mb-4 italic">
              {clientConfig.forfaitMariee.tagline}
            </p>
            <ul className="text-left mb-6 inline-block text-sm text-charcoal/70 font-sans space-y-1.5">
              {clientConfig.forfaitMariee.includes.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-gold flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t border-rose-gold/20 pt-5 mt-2">
              <span className="font-display text-3xl text-rose-gold">
                {clientConfig.forfaitMariee.price}
              </span>
              <button
                onClick={() => handleBook("Forfait Mariée Lumière")}
                id="book-forfait-mariee"
                className="flex items-center gap-2 bg-rose-gold text-ivory text-sm font-medium px-6 py-3 rounded-full hover:bg-charcoal transition-colors"
              >
                <MessageCircle size={14} />
                Demander ce forfait
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
