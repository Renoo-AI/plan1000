import { useState } from "react";
import { clientConfig } from "../data/client.config";
import { MessageCircle, CheckCircle, Loader } from "lucide-react";

const services = clientConfig.services.flatMap((cat) =>
  cat.items.map((item) => `${cat.category} — ${item.name}`)
);

type FormState = "idle" | "loading" | "success";

export default function Booking() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    // Build WhatsApp message from form
    const msg = `Bonjour Lumière Studio ! 👋

Je souhaite prendre un rendez-vous :

🧖 Soin : ${form.service}
📅 Date souhaitée : ${form.date || "À définir ensemble"}
📞 Prénom : ${form.name}
📱 Téléphone : ${form.phone}
${form.message ? `\n💬 Message : ${form.message}` : ""}

Merci !`;

    setTimeout(() => {
      const url = `https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank");
      setFormState("success");
    }, 800);
  };

  return (
    <section id="booking" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left — Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-rose-gold" />
              <span className="text-rose-gold text-xs tracking-[0.4em] font-sans uppercase font-medium">
                Prendre Rendez-vous
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal mb-6">
              Réservez votre
              <br />
              <em className="text-rose-gold italic font-light">moment beauté</em>
            </h2>
            <p className="text-charcoal/60 font-sans leading-relaxed mb-8">
              Remplissez ce formulaire — nous vous répondrons via WhatsApp dans
              l'heure pour confirmer votre rendez-vous.
            </p>

            {/* Why book */}
            <ul className="space-y-4">
              {[
                "Confirmation rapide par WhatsApp",
                "Rappel automatique 24h avant votre RDV",
                "Annulation ou modification sans frais",
                "Tarifs affichés, zéro surprise",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-charcoal/70 font-sans text-sm">
                  <div className="w-5 h-5 rounded-full bg-rose-gold/15 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-rose-gold" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            {/* Direct WhatsApp */}
            <div className="mt-10 p-5 rounded-2xl bg-green-50 border border-green-200">
              <p className="text-green-800 font-sans text-sm font-medium mb-3">
                Préférez contacter directement ?
              </p>
              <a
                href={`https://wa.me/${clientConfig.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                id="direct-whatsapp-btn"
                className="flex items-center gap-2 bg-green-600 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-green-700 transition-colors inline-flex w-fit"
              >
                <MessageCircle size={15} />
                WhatsApp {clientConfig.phone}
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-ivory rounded-3xl p-8 border border-champagne/30">
            {formState === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={56} className="text-rose-gold mb-4" />
                <h3 className="font-display text-2xl text-charcoal mb-2">
                  Demande envoyée !
                </h3>
                <p className="text-charcoal/60 font-sans text-sm leading-relaxed">
                  Votre demande de rendez-vous a été envoyée via WhatsApp. Nous
                  vous répondrons dans l'heure.
                </p>
                <button
                  onClick={() => {
                    setFormState("idle");
                    setForm({ name: "", phone: "", service: "", date: "", message: "" });
                  }}
                  className="mt-6 text-rose-gold text-sm font-medium underline"
                >
                  Faire une nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="booking-form">
                <div>
                  <label className="block text-xs font-sans font-medium text-charcoal/60 tracking-wide uppercase mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre prénom"
                    id="booking-name"
                    className="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-charcoal font-sans text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-rose-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-charcoal/60 tracking-wide uppercase mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+216 XX XXX XXX"
                    id="booking-phone"
                    className="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-charcoal font-sans text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-rose-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-charcoal/60 tracking-wide uppercase mb-2">
                    Soin souhaité *
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    id="booking-service"
                    className="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-charcoal font-sans text-sm focus:outline-none focus:border-rose-gold transition-colors appearance-none"
                  >
                    <option value="">Choisir un soin…</option>
                    {services.map((svc, i) => (
                      <option key={i} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-charcoal/60 tracking-wide uppercase mb-2">
                    Date souhaitée
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    id="booking-date"
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-charcoal font-sans text-sm focus:outline-none focus:border-rose-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-charcoal/60 tracking-wide uppercase mb-2">
                    Message (optionnel)
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Précisions, questions…"
                    id="booking-message"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-charcoal font-sans text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-rose-gold transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === "loading"}
                  id="booking-submit"
                  className="w-full flex items-center justify-center gap-2 bg-rose-gold text-ivory font-sans font-medium text-sm tracking-wider py-4 rounded-full hover:bg-charcoal transition-all duration-300 disabled:opacity-70 shadow-md hover:shadow-lg"
                >
                  {formState === "loading" ? (
                    <>
                      <Loader size={16} className="animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <MessageCircle size={16} />
                      Envoyer ma demande via WhatsApp
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-charcoal/40 font-sans">
                  Votre demande sera envoyée via WhatsApp · Confirmation sous 1h
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
