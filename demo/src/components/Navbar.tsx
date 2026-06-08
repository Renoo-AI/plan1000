import { useState, useEffect } from "react";
import { clientConfig } from "../data/client.config";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services & Tarifs" },
  { href: "#galerie", label: "Galerie" },
  { href: "#temoignages", label: "Avis" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md shadow-sm border-b border-champagne/30"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col"
        >
          <span className="font-display text-2xl font-light tracking-widest text-charcoal">
            LUMIÈRE
          </span>
          <span className="text-xs tracking-[0.3em] text-rose-gold uppercase font-sans font-medium -mt-1">
            Studio
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="text-sm tracking-wider text-charcoal/70 hover:text-rose-gold transition-colors duration-300 font-sans uppercase"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-rose-gold text-ivory text-sm font-sans font-medium tracking-wider px-5 py-2.5 rounded-full hover:bg-champagne hover:text-charcoal transition-all duration-300 shadow-sm hover:shadow-md"
            id="nav-book-btn"
          >
            <Phone size={14} />
            Réserver
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-charcoal"
          aria-label="Menu"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-ivory/98 backdrop-blur-md border-t border-champagne/30 transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left py-3 text-sm tracking-wider text-charcoal/80 hover:text-rose-gold transition-colors font-sans uppercase border-b border-champagne/20 last:border-0"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={`https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-rose-gold text-ivory text-sm font-medium tracking-wider px-5 py-3 rounded-full w-full"
              id="mobile-book-btn"
            >
              <Phone size={14} />
              Réserver maintenant
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
