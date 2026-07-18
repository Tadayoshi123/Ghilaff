# Ghilaff — E-commerce Algérie

Boutique en ligne responsive (Next.js + TypeScript) avec paiement à la livraison (COD), couverture des **69 wilayas**, admin complet et intégration **Amana Speed Service**.

## Démarrage rapide

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

### Compte admin (seed)

- Email : `admin@boutique.dz`
- Mot de passe : `admin123`

## Configuration

Copier [.env.example](.env.example) vers `.env` :

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite local `file:./dev.db` (ou PostgreSQL en prod) |
| `AUTH_SECRET` | Secret NextAuth (longue chaîne aléatoire) |
| `AMANA_API_TOKEN` | Token API Bearer (dashboard Amana / Ecotrack) |
| `AMANA_API_BASE` | Optionnel — défaut `https://amana.ecotrack.dz` |
| `NEXT_PUBLIC_STORE_NAME` | Nom affiché (ex. Ghilaff) |

## Intégration Amana Speed Service

Amana Speed utilise l’API **Ecotrack** : un seul **Bearer token**, pas de GUID.

1. Connectez-vous au dashboard marchand : [amana.ecotrack.dz](https://amana.ecotrack.dz).
2. Récupérez le **token API** (clé / Bearer).
3. Ajoutez-le dans `.env` :
   ```env
   AMANA_API_TOKEN=votre_token
   AMANA_API_BASE=https://amana.ecotrack.dz
   ```
4. Redémarrez le serveur (`npm run dev`).
5. Flux opérationnel :
   - Le client passe une commande COD sur le site
   - En admin → **Commandes** → ouvrir la commande
   - (Optionnel) **Confirmer**, puis **Expédier via Amana**
   - Le site crée le colis chez Amana, stocke le **tracking** et le lien **bordereau**

Sans token API, le bouton crée un tracking **démo** pour tester le parcours.

Les tarifs de livraison affichés au checkout sont gérés dans **Admin → Tarifs livraison** (pas de sync auto des prix).

## Langues

Toggle **FR / دارجة / EN** dans la navbar.  
Les produits ont des champs nom/description en 3 langues (saisis dans l’admin).

## Fonctionnalités

- Catalogue produits avec **variantes flexibles** (JSON attributs)
- Panier + checkout COD (wilaya → commune, domicile / stop-desk)
- Tarifs livraison par wilaya (69 wilayas seedées)
- Suivi commande (référence + téléphone)
- Admin : dashboard, produits/stocks, commandes, clients, tarifs
- Expédition Amana Speed + bordereau

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Prisma + SQLite (dev) — adaptable PostgreSQL
- NextAuth (credentials admin)
- `geoalgeria` (wilayas / communes)

## Scripts

| Commande | Rôle |
|----------|------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm run db:seed` | Seed admin, produits démo, tarifs |
| `npm run db:reset` | Reset DB + seed |
