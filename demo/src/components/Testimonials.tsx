import { clientConfig } from "../data/client.config";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="temoignages" className="py-24 bg-ivory">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-rose-gold" />
            <span className="text-rose-gold text-xs tracking-[0.4em] font-sans uppercase font-medium">
              Elles Témoignent
            </span>
            <div className="h-px w-12 bg-rose-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal mb-4">
            Ce qu'elles disent
          </h2>
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={20}
                className="text-rose-gold fill-rose-gold"
              />
            ))}
            <span className="text-charcoal/60 font-sans text-sm ml-2">
              5.0 · 120+ avis Google
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {clientConfig.testimonials.map((t, i) => (
            <div
              key={i}
              id={`testimonial-${i}`}
              className="bg-white rounded-3xl p-8 border border-champagne/30 hover:border-rose-gold/30 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="text-rose-gold fill-rose-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-sans text-charcoal/75 text-base leading-relaxed mb-6 italic">
                "{t.text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-champagne/30 pt-5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-champagne to-rose-gold/50 flex items-center justify-center text-ivory font-display text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-sans font-semibold text-charcoal text-sm">
                    {t.name}
                  </div>
                  <div className="text-charcoal/50 text-xs font-sans">
                    {t.city}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google badge */}
        <div className="text-center mt-10">
          <p className="text-charcoal/40 text-xs font-sans tracking-wide">
            Avis vérifiés sur Google Maps · Lumière Studio, Tunis
          </p>
        </div>
      </div>
    </section>
  );
}
