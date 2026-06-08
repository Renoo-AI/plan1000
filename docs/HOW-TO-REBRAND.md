# How to Rebrand for a New Client
### Complete a new salon demo in under 1 hour

---

## The 5-Minute Version (Quick Rebrand)

**Only ONE file needs to change for 90% of rebrands:**
`demo/src/data/client.config.ts`

Open it and update:
1. `name` — salon name
2. `tagline` — their tagline or a generic one that fits
3. `address` — their address
4. `whatsapp` — their WhatsApp number
5. `phone` — their phone
6. `email` — their email (or your placeholder)
7. `instagram` / `facebook` — their social links
8. `hours` — their opening hours
9. `services` — their actual service list with real prices
10. `testimonials` — replace with real ones from their Google reviews

That's it. The entire site updates automatically.

---

## Full Rebrand Checklist (for a paid project)

### Phase 1 — Information Gathering (client provides)
- [ ] Business name and tagline
- [ ] Logo (PNG with transparent background preferred)
- [ ] Brand colors (hex codes or "I like this color palette" examples)
- [ ] Full service list with prices
- [ ] Opening hours
- [ ] Address + Google Maps link
- [ ] WhatsApp / phone / email
- [ ] Instagram + Facebook links
- [ ] 5–10 photos of their work (or AI-generate if they don't have good ones)
- [ ] 3–5 testimonials (from their Google reviews or Instagram comments)

### Phase 2 — Customization (you do this)
- [ ] Update `client.config.ts` with all their info
- [ ] Replace images in `demo/src/assets/` with their photos
- [ ] Update Tailwind colors in `tailwind.config.ts` to match their brand
- [ ] Update meta tags in `index.html` (title, description, OG)
- [ ] Add their logo to the Navbar (replace text logo with `<img>` tag)
- [ ] Adjust font choice if their brand uses different typography

### Phase 3 — Deployment
- [ ] `git add . && git commit -m "Rebrand: [Client Name]"`
- [ ] `git push` to GitHub
- [ ] Vercel auto-deploys from main branch
- [ ] Test on mobile (iPhone + Android)
- [ ] Share URL with client for approval
- [ ] Connect their custom domain (optional)

---

## Changing Colors for a New Client

In `tailwind.config.ts`, update these values:

```typescript
colors: {
  ivory: "#FAF7F0",       // ← background color
  champagne: "#E8D5B7",   // ← subtle accents
  "rose-gold": "#C4956A", // ← PRIMARY brand color (buttons, accents)
  "dusty-rose": "#C17F7F",// ← secondary accent
  charcoal: "#2C2C2C",    // ← text color (usually keep this)
},
```

**Example color swaps for different niches:**
- **Perfumerie:** `rose-gold` → deep purple `#6B4E71`
- **Restaurant:** `rose-gold` → warm amber `#D4813A`
- **Fashion boutique:** `rose-gold` → slate blue `#5C6E8B`
- **Spa/wellness:** `rose-gold` → forest green `#4A7C59`

---

## Replacing Images

1. Put client photos in `demo/src/assets/`
2. In each component, update the import:
   ```tsx
   // Before:
   import heroImg from "../assets/lumiere_hero.png";
   // After:
   import heroImg from "../assets/[client-name]_hero.jpg";
   ```
3. If client has no good photos → use AI generation tool to create matching images

---

## Time Estimates per Rebrand

| Task | Time |
|------|------|
| Update `client.config.ts` | 15 min |
| Swap images | 10 min |
| Update colors + logo | 10 min |
| Update meta tags | 5 min |
| Test + deploy | 10 min |
| **Total** | **~50 min** |

For a **paid client at 400–600 DT**, 50 minutes of work = excellent rate.
For **1,000 DT**, add custom design work = 3–4 hours total.
