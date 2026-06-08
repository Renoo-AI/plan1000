# $1,000 Client System
### Premium digital presence for Tunisian beauty businesses
**Stack:** Vite + React + TypeScript + Tailwind CSS → Vercel

---

## What This Is

A complete, productized system for selling premium websites to Tunisian beauty salons and aesthetic centers. Built to be:
- **Fast to demo** — one live URL convinces faster than any PDF
- **Fast to rebrand** — new client ready in under 1 hour
- **Effective to sell** — includes DM templates, reply handling, and closing playbook

---

## Project Structure

```
1000-dollar-client-system/
├── demo/                    ← Live demo: "Lumière Studio" beauty salon
│   ├── src/
│   │   ├── components/      ← Navbar, Hero, Services, Gallery, Booking, Contact, Footer
│   │   ├── data/
│   │   │   └── client.config.ts   ← ⭐ THE key file — change this to rebrand
│   │   ├── assets/          ← Images (AI-generated, premium quality)
│   │   └── App.tsx
│   ├── tailwind.config.ts
│   └── vite.config.ts
│
├── crm/
│   ├── leads.json           ← Lead database (JSON)
│   └── leads-template.csv  ← Same data, CSV format for Excel
│
├── outreach/
│   ├── dm-templates.md      ← 9 DM variants for every scenario
│   └── reply-playbook.md   ← How to handle every type of reply
│
├── closing/
│   └── closing-playbook.md ← Discovery → demo → pricing → deposit → delivery
│
├── docs/
│   ├── HOW-TO-REBRAND.md   ← Customize for a new client in <1 hour
│   └── DEPLOYMENT.md       ← Deploy to Vercel step by step
│
└── README.md               ← This file
```

---

## Quick Start

```bash
cd demo
npm install
npm run dev
# → Opens at http://localhost:5173
```

---

## The Demo

**"Lumière Studio"** — a composite fictional beauty salon based on 3–5 real Tunisian salons.

Pages included:
- **Hero** — full-screen, booking CTA, animated text
- **Services & Tarifs** — tabbed catalog with real prices + WhatsApp booking per service
- **Galerie** — filterable photo grid with lightbox
- **Témoignages** — 4 testimonial cards with star ratings
- **Réservation** — booking form that generates a WhatsApp message (no backend)
- **Contact** — address, hours, phone, social, map

---

## The Offer (Summary)

| Tier | Price | What's included |
|------|-------|----------------|
| Essentielle | 400–600 DT | 1-page vitrine, WhatsApp button, services+prices, deploy |
| Professionnelle | 900–1,300 DT | Multi-page, catalog, gallery, booking form, SEO |
| Premium | 1,800–2,500 DT | Full custom, analytics, QR codes, admin-editable, 30-day support |

**Recurring:** 100–200 DT/month for content updates + maintenance

---

## The Sales Process

1. Find a salon with active Instagram but no website / weak website
2. Score them (1–100) using the CRM criteria
3. Write personalized DM using `outreach/dm-templates.md`
4. Wait for reply → handle using `outreach/reply-playbook.md`
5. Send demo URL when they're interested
6. Close using `closing/closing-playbook.md`
7. Collect 50% deposit → build → deliver → collect 50%
8. Ask for referral + testimonial

---

## Rebrand for a New Client

See `docs/HOW-TO-REBRAND.md` — takes under 1 hour.
**One file to change:** `demo/src/data/client.config.ts`

---

## Deploy

See `docs/DEPLOYMENT.md` — takes 10 minutes.
GitHub → Vercel → Live URL → Send to prospect.

---

## Target Market

- 🎯 **Primary niche:** Beauty salons / aesthetic centers, Tunis + Sousse + Sfax
- 📊 **Market:** 3,000–6,000 salons, 75%+ with no professional website
- 💡 **Pain:** DM overflow, no booking system, invisible on Google
- 💰 **Opportunity:** Avg competitor quality = 3/10. Bar is extremely low.

---

## Security Notes

- No API keys stored anywhere in this repo
- No user data collected (booking form → WhatsApp only)
- No backend dependencies
- All images are AI-generated (no copyright issues)

---

## Next Steps (After First Client)

- [ ] Add Google Analytics 4 tracking
- [ ] Build admin panel for client to update their own content
- [ ] Add Calendly integration for automated calendar booking
- [ ] Create restaurant/café variant
- [ ] Create fashion boutique variant
- [ ] Build lead scoring script to auto-rate Instagram accounts
