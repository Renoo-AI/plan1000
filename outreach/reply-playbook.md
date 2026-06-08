# Reply Handling Playbook
### What to do when they respond — Step by step

---

## Step 1 — Classify the Reply

When you receive a reply, first classify it:

| Reply Type | Keywords | Next Action |
|-----------|---------|-------------|
| **Interested** | "oui", "intéressant", "envoyez", "montrez-moi" | → Send demo URL immediately |
| **Wants price** | "combien", "quel prix", "tarif", "budget" | → Use Price Reply script below |
| **Wants demo** | "envoyez le lien", "vous avez un exemple" | → Send demo URL + brief message |
| **Objection** | "j'ai déjà", "pas maintenant", "on verra" | → Acknowledge + soft follow-up |
| **Not interested** | "non merci", "pas besoin" | → Template 9 + close loop |
| **No budget** | "trop cher", "on n'a pas le budget" | → Reframe ROI, offer Tier A |
| **Has website** | "j'ai déjà un site" | → Inspect their site, point out one gap |
| **Unclear** | Short or vague reply | → Ask one clarifying question |

---

## Handling Each Reply Type

### 🟢 INTERESTED / "Envoyez le lien"

```
Voilà ! 🎉 [Demo URL]

C'est un exemple — votre version aurait votre nom, vos couleurs, vos soins et vos prix.

Regardez surtout sur téléphone, c'est là que vos clientes vous trouveront.

Dites-moi ce que vous en pensez 😊
```

**CRM Update:** Status → `demo_sent` | Next action: Follow-up in 48h if no response

---

### 💬 WANTS PRICE (before seeing demo)

**Rule: Never give price before they see the demo. Always show work first.**

```
Je préfère vous montrer le résultat d'abord — comme ça vous jugerez par vous-même si ça vaut votre investissement.

[Demo URL]

Les tarifs commencent à 400 DT. On en parle après que vous ayez vu le travail ? 😊
```

---

### 🔵 HAS WEBSITE ALREADY

1. Go check their website right now
2. Find ONE genuine, polite issue (slow load on mobile / no booking / no prices / outdated design)
3. Reply:

```
J'ai regardé votre site — [specific observation].

Ce que je propose est différent : optimisé pour mobile, avec un vrai bouton de réservation et vos tarifs affichés clairement.

Voici pour comparer : [Demo URL]

Rien ne vous engage — juste pour voir 😊
```

---

### 🟡 "TROP CHER" / No Budget

```
Je comprends — c'est un investissement, pas une dépense.

Voici comment je le vois : un rendez-vous manqué vous coûte environ 50–100 DT. Si le site vous évite 5 rendez-vous manqués par mois, il se rembourse en moins de 2 mois.

J'ai aussi une formule à 400 DT pour commencer — une page vitrine simple mais professionnelle.

Ça vous intéresse qu'on en discute ?
```

---

### ⏸️ "PAS MAINTENANT" / "On verra"

```
Pas de problème — je comprends que ce n'est peut-être pas le bon moment.

Je vous laisse le lien de toute façon, pour y revenir quand vous voulez :
[Demo URL]

Et si vous avez des questions entre-temps, je suis là 😊
```

**CRM Update:** Status → `not_now` | Next action: Follow-up in 3 weeks

---

### ❓ UNCLEAR / Short Reply

If they reply with "ok", "ah bon?", "intéressant" without asking anything:

```
Oui, exactement 😊 Vous voulez que je vous envoie le lien pour voir ?
```

One question. Simple. Don't over-explain.

---

### ❌ NOT INTERESTED

Use Template 9. Close the loop professionally. Mark as `lost` in CRM.
**Never argue. Never follow up more than twice after this.**

---

## CRM Update Rules After Each Reply

After every reply received:
1. Open `crm/leads.json`
2. Update `status` field
3. Update `nextAction` field with specific next step + date
4. Add notes about what they said

| Status Values |
|--------------|
| `not_contacted` |
| `dm_sent` |
| `demo_sent` |
| `reply_received` |
| `interested` |
| `discovery_call` |
| `offer_sent` |
| `negotiating` |
| `deposit_received` |
| `in_progress` |
| `delivered` |
| `closed_won` |
| `not_now` |
| `lost` |
