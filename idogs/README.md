# 🐾 IDogs

Application web complète de gestion et de vente de chiens de race — **React** (frontend),
**Node.js / Express** (backend, JavaScript uniquement, aucun PHP) et **PostgreSQL** (base de données propre au projet).

Toutes les images (chiens et races) sont importées par l'admin et stockées **sur le serveur backend lui-même**
(dossier `backend/uploads/`) — aucune image ni donnée n'est chargée depuis un site externe.

---

## 1. Prérequis

- Node.js 18 ou plus (https://nodejs.org)
- PostgreSQL 13 ou plus, installé et démarré localement (https://www.postgresql.org/download/)

## 2. Créer la base de données PostgreSQL

Ouvre un terminal `psql` (ou pgAdmin) et crée la base :

```sql
CREATE DATABASE idogs_db;
```

## 3. Installer et configurer le backend

```bash
cd backend
npm install
cp .env.example .env
```

Ouvre le fichier `.env` et renseigne tes propres identifiants PostgreSQL :

```
PGHOST=localhost
PGPORT=5432
PGDATABASE=idogs_db
PGUSER=postgres
PGPASSWORD=ton_mot_de_passe
PORT=5000
JWT_SECRET=une_longue_chaine_secrete_aleatoire
FRONTEND_URL=http://localhost:3000
```

Initialise les tables et crée le compte admin par défaut :

```bash
npm run init-db
```

Cette commande affiche l'email et le mot de passe du compte admin créé
(par défaut : `admin@idogs.mg` / `admin123` — à changer après la première connexion).

Démarre le serveur :

```bash
npm start
```

Le backend tourne sur **http://localhost:5000**, et l'API sur `http://localhost:5000/api`.

## 4. Installer et configurer le frontend

Dans un **second terminal** :

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

Le site s'ouvre automatiquement sur **http://localhost:3000**.

## 5. Se connecter en tant qu'administrateur

- Va sur la page **Connexion**
- Utilise le compte admin créé par `npm run init-db`
- Une fois connecté, le lien **"🛡 Espace admin"** apparaît dans la barre de navigation
- Sur les pages **Dashboard** et **Informations**, des boutons d'ajout/modification/suppression
  apparaissent automatiquement pour l'admin, avec import de vraies photos

## 6. Fonctionnalités principales

| Page | Description |
|---|---|
| **Accueil** | Page d'introduction au site |
| **Dashboard** | Gestion professionnelle des chiens (vraies photos + caractéristiques), CRUD admin |
| **Commande** | Boutique : tri par race, panier, compte requis pour commander, formulaire client, bon de commande imprimable |
| **Informations** | Catalogue des races de chiens, CRUD admin avec vraies photos |
| **À propos** | Présentation du site |
| **Espace admin** | Suivi et gestion des commandes clients (changement de statut) |

## 7. Structure du projet

```
idogs/
├── backend/            # API Node.js / Express + PostgreSQL
│   ├── routes/          # auth, chiens, races, panier, commandes
│   ├── middleware/       # JWT, upload d'images
│   ├── scripts/initDb.js # initialisation de la base
│   ├── uploads/          # vraies photos importées par l'admin
│   ├── schema.sql
│   └── server.js
└── frontend/           # Application React
    └── src/
        ├── components/  # Navbar, Footer, formulaires admin
        ├── context/     # Auth + Panier
        ├── pages/       # Accueil, Dashboard, Commande, Informations, À propos, Admin...
        └── styles/
```

## 8. Notes techniques

- Authentification par **JWT**, mots de passe hachés avec **bcrypt**
- Le panier est stocké côté serveur, lié au compte utilisateur
- Une commande génère automatiquement un **bon de commande imprimable** (bouton d'impression du navigateur)
- Le stock des chiens est automatiquement décrémenté après validation d'une commande
