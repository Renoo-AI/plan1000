# Deployment Guide
### From localhost to live Vercel URL in 10 minutes

---

## Prerequisites
- Node.js 18+ installed
- Git installed
- GitHub account (Renoo-AI)
- Vercel account (free tier is sufficient)

---

## Step 1 — Build Locally First (verify it works)

```bash
cd 1000-dollar-client-system/demo
npm install
npm run build
```

If build succeeds with no errors → ready to deploy.

To preview locally:
```bash
npm run preview
```

---

## Step 2 — Push to GitHub

```bash
# From the root of 1000-dollar-client-system/
git init
git add .
git commit -m "Initial: Lumière Studio demo"
git branch -M main
git remote add origin https://github.com/Renoo-AI/plan1000.git
git push -u origin main
```

---

## Step 3 — Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
cd demo
vercel --prod
```
Follow the prompts:
- Project name: `lumiere-studio-demo`
- Root directory: `./` (since you're already in demo/)
- Framework: Vite (auto-detected)

**Result:** Live URL like `lumiere-studio-demo.vercel.app`

### Option B — Vercel Dashboard (visual)
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import from GitHub → select `Renoo-AI/plan1000`
4. Set Root Directory to `1000-dollar-client-system/demo`
5. Framework: Vite (auto-detected)
6. Click Deploy

---

## Step 4 — Custom Domain (optional, for paid clients)

In Vercel Dashboard → Project → Settings → Domains:
1. Add domain: `lumiere-studio.tn` or `www.lumiere-studio.com`
2. Copy the DNS records Vercel provides
3. Go to your domain registrar (e.g., Registrar.tn for .tn)
4. Add the DNS records
5. Wait 5–30 minutes for propagation

---

## Step 5 — Environment Variables

No backend = no env vars needed for this demo. 

If you later add analytics:
1. Get your Google Analytics Measurement ID (G-XXXXXXXXXX)
2. In Vercel Dashboard → Settings → Environment Variables
3. Add: `VITE_GA_ID` = `G-XXXXXXXXXX`

---

## Redeploying After Changes

After any edit:
```bash
git add .
git commit -m "Update: [what you changed]"
git push
```

Vercel auto-redeploys from main branch in ~30 seconds. Share the same URL — it updates automatically.

---

## Per-Client Project Setup

For each new paying client, create a separate branch or repo:

```bash
# Create client branch
git checkout -b client/[salon-name]

# Make their changes in client.config.ts
# Push
git push origin client/[salon-name]

# In Vercel, create a new project from the same repo
# Set branch to client/[salon-name]
# Result: separate URL per client
```

**Client URL pattern:** `[salonname]-site.vercel.app` → good for initial delivery
**Upgrade:** Connect their actual domain after they pay
