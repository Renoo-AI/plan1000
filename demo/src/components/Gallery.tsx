import { useState } from "react";
import facialImg from "../assets/lumiere_facial.png";
import nailsImg from "../assets/lumiere_nails.png";
import makeupImg from "../assets/lumiere_makeup.png";
import massageImg from "../assets/lumiere_massage.png";
import heroImg from "../assets/lumiere_hero.png";

const galleryItems = [
  {
    id: "g1",
    src: facialImg,
    category: "Soins Visage",
    label: "Soin HydraFacial® — Résultat immédiat",
    tag: "soins",
  },
  {
    id: "g2",
    src: nailsImg,
    category: "Onglerie",
    label: "Pose gel nude — Nail art délicat",
    tag: "ongles",
  },
  {
    id: "g3",
    src: makeupImg,
    category: "Maquillage",
    label: "Maquillage mariée — Éclat naturel",
    tag: "maquillage",
  },
  {
    id: "g4",
    src: massageImg,
    category: "Massage & Hammam",
    label: "Massage corps complet — Détente absolue",
    tag: "massage",
  },
  {
    id: "g5",
    src: heroImg,
    category: "L'Institut",
    label: "Notre espace — Confort & élégance",
    tag: "studio",
  },
];

const filters = [
  { key: "all", label: "Tout" },
  { key: "soins", label: "Soins Visage" },
  { key: "ongles", label: "Onglerie" },
  { key: "maquillage", label: "Maquillage" },
  { key: "massage", label: "Massage" },
  { key: "studio", label: "L'Institut" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.tag === activeFilter);

  return (
    <section id="galerie" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-rose-gold" />
            <span className="text-rose-gold text-xs tracking-[0.4em] font-sans uppercase font-medium">
              Notre Travail
            </span>
            <div className="h-px w-12 bg-rose-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal mb-4">
            Galerie
          </h2>
          <p className="text-charcoal/60 font-sans text-base max-w-md mx-auto">
            Chaque photo, une cliente satisfaite. Votre transformation commence ici.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              id={`gallery-filter-${f.key}`}
              className={`px-5 py-2 rounded-full text-xs font-sans font-medium tracking-wide transition-all duration-300 ${
                activeFilter === f.key
                  ? "bg-charcoal text-ivory"
                  : "bg-ivory text-charcoal/60 hover:bg-champagne/30 border border-champagne/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightbox(item.src)}
              id={`gallery-item-${item.id}`}
              className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-300 flex flex-col items-center justify-end p-4">
                <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-center">
                  <span className="text-xs text-champagne font-sans tracking-widest uppercase">
                    {item.category}
                  </span>
                  <p className="text-ivory text-sm font-sans font-medium mt-1">
                    {item.label}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-[100] bg-charcoal/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
            id="gallery-lightbox"
          >
            <div className="max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl">
              <img
                src={lightbox}
                alt="Galerie Lumière Studio"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="absolute bottom-6 text-ivory/60 text-xs font-sans tracking-wide">
              Cliquer pour fermer
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
