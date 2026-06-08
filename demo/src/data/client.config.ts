// ====================================================
// LUMIÈRE STUDIO — Client Configuration File
// ====================================================
// To rebrand for a new client, only edit THIS file.
// All components read from here. Change in 5 minutes.
// ====================================================

export const clientConfig = {
  // --- Brand Identity ---
  name: "Lumière Studio",
  tagline: "La beauté, à votre rythme.",
  description:
    "Institut de beauté & centre esthétique à Tunis — Épilation, soins visage, onglerie, maquillage, massage. Réservez en ligne en 30 secondes.",
  city: "Tunis, La Marsa",
  address: "23 Rue de la République, La Marsa, Tunis 2070",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192!2d10.3254!3d36.8882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDUzJzE3LjUiTiAxMMKwMTknMzEuNCJF!5e0!3m2!1sfr!2stn!4v1234567890",

  // --- Contact ---
  whatsapp: "+21698000000", // ← Replace with real number before sending demo
  whatsappMessage: "Bonjour Lumière Studio, je voudrais prendre un rendez-vous pour ",
  phone: "+216 98 000 000",
  email: "contact@lumiere-studio.tn",
  instagram: "https://www.instagram.com/lumierestudio.tn",
  facebook: "https://www.facebook.com/lumierestudio.tn",

  // --- Hours ---
  hours: [
    { day: "Lundi – Vendredi", time: "09h00 – 20h00" },
    { day: "Samedi", time: "09h00 – 21h00" },
    { day: "Dimanche", time: "10h00 – 18h00" },
  ],

  // --- Services Catalog ---
  services: [
    {
      id: "epilation",
      category: "Épilation",
      emoji: "✨",
      items: [
        { name: "Épilation cire jambes complètes", price: "35 DT", duration: "45 min" },
        { name: "Épilation cire aisselles", price: "15 DT", duration: "15 min" },
        { name: "Épilation cire maillot intégral", price: "25 DT", duration: "20 min" },
        { name: "Épilation laser séance visage", price: "80 DT", duration: "30 min" },
        { name: "Épilation laser corps complet", price: "250 DT", duration: "90 min" },
        { name: "Épilation fil sourcils", price: "12 DT", duration: "10 min" },
      ],
    },
    {
      id: "soins-visage",
      category: "Soins Visage",
      emoji: "🌿",
      items: [
        { name: "Soin hydratant classique", price: "65 DT", duration: "60 min" },
        { name: "HydraFacial® professionnel", price: "150 DT", duration: "75 min" },
        { name: "Soin anti-âge tenseur", price: "120 DT", duration: "75 min" },
        { name: "Peeling éclat", price: "90 DT", duration: "45 min" },
        { name: "Nettoyage de peau profond", price: "75 DT", duration: "60 min" },
        { name: "Masque LED thérapie", price: "55 DT", duration: "30 min" },
      ],
    },
    {
      id: "ongles",
      category: "Onglerie",
      emoji: "💅",
      items: [
        { name: "Manucure classique", price: "30 DT", duration: "45 min" },
        { name: "Pédicure soin", price: "40 DT", duration: "60 min" },
        { name: "Pose gel couleur", price: "55 DT", duration: "60 min" },
        { name: "Nail art (design)", price: "70 DT", duration: "75 min" },
        { name: "Semi-permanent mains", price: "45 DT", duration: "45 min" },
        { name: "Extension résine/gel", price: "85 DT", duration: "90 min" },
      ],
    },
    {
      id: "maquillage",
      category: "Maquillage",
      emoji: "💄",
      items: [
        { name: "Maquillage naturel jour", price: "60 DT", duration: "45 min" },
        { name: "Maquillage soirée", price: "90 DT", duration: "60 min" },
        { name: "Maquillage mariée", price: "180 DT", duration: "90 min" },
        { name: "Cours maquillage particulier", price: "120 DT", duration: "90 min" },
        { name: "Maquillage événementiel", price: "75 DT", duration: "60 min" },
      ],
    },
    {
      id: "massage",
      category: "Massage & Hammam",
      emoji: "🕊️",
      items: [
        { name: "Massage relaxant dos", price: "70 DT", duration: "45 min" },
        { name: "Massage corps complet", price: "110 DT", duration: "75 min" },
        { name: "Drainage lymphatique", price: "90 DT", duration: "60 min" },
        { name: "Hammam gommage corps", price: "80 DT", duration: "60 min" },
        { name: "Ritual spa duo", price: "220 DT", duration: "120 min" },
      ],
    },
  ],

  // --- Featured Package (anchor product) ---
  forfaitMariee: {
    name: "Forfait Mariée Lumière",
    price: "490 DT",
    tagline: "Le jour le plus important mérite le meilleur.",
    includes: [
      "Maquillage mariée professionnel",
      "Soin visage préparatoire",
      "Épilation complète",
      "Pose gel ongles mains & pieds",
      "Massage relaxant 45 min",
      "Essai maquillage (1 séance incluse)",
    ],
  },

  // --- Testimonials ---
  testimonials: [
    {
      name: "Sana B.",
      city: "Tunis",
      rating: 5,
      text: "Enfin un salon qui affiche ses prix et qui permet de réserver en ligne ! J'ai pris rendez-vous à minuit depuis mon téléphone. Résultat impeccable, équipe professionnelle.",
    },
    {
      name: "Leila M.",
      city: "La Marsa",
      rating: 5,
      text: "Le HydraFacial était incroyable. Ma peau n'a jamais été aussi lumineuse. Le site m'a donné confiance avant même d'entrer — c'est rare pour un salon tunisien.",
    },
    {
      name: "Fatma K.",
      city: "Ennasr",
      rating: 5,
      text: "Maquillage mariée absolument parfait. Elles ont respecté mon style, écouté mes envies. Je recommande à toutes mes amies. Réservation simple, confirmation rapide.",
    },
    {
      name: "Amira T.",
      city: "Sousse",
      rating: 5,
      text: "Je venais de Sousse spécialement pour le massage corps complet. Ça valait largement le déplacement. L'ambiance est ultra relaxante, très professionnel.",
    },
  ],
};

export type ServiceCategory = (typeof clientConfig.services)[0];
export type ServiceItem = ServiceCategory["items"][0];
