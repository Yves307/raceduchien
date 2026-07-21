-- =========================================================
-- Schéma de la base de données IDogs (PostgreSQL)
-- =========================================================

DROP TABLE IF EXISTS commande_details CASCADE;
DROP TABLE IF EXISTS commandes CASCADE;
DROP TABLE IF EXISTS panier CASCADE;
DROP TABLE IF EXISTS chiens CASCADE;
DROP TABLE IF EXISTS races CASCADE;
DROP TABLE IF EXISTS utilisateurs CASCADE;

-- Utilisateurs (clients et admin)
CREATE TABLE utilisateurs (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    telephone VARCHAR(30),
    adresse VARCHAR(255),
    role VARCHAR(20) NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Races de chiens (page "Informations")
CREATE TABLE races (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) UNIQUE NOT NULL,
    origine VARCHAR(100),
    description TEXT,
    caractere TEXT,
    taille_moyenne VARCHAR(50),
    esperance_vie VARCHAR(50),
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Chiens disponibles à la vente (page "Dashboard" / "Commande")
CREATE TABLE chiens (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    race_id INTEGER REFERENCES races(id) ON DELETE SET NULL,
    age VARCHAR(50),
    taille VARCHAR(50),
    poids VARCHAR(50),
    couleur VARCHAR(100),
    prix NUMERIC(10, 2) NOT NULL DEFAULT 0,
    stock INTEGER NOT NULL DEFAULT 1,
    description TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Panier (lié à un utilisateur)
CREATE TABLE panier (
    id SERIAL PRIMARY KEY,
    utilisateur_id INTEGER NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
    chien_id INTEGER NOT NULL REFERENCES chiens(id) ON DELETE CASCADE,
    quantite INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE (utilisateur_id, chien_id)
);

-- Commandes
CREATE TABLE commandes (
    id SERIAL PRIMARY KEY,
    utilisateur_id INTEGER NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
    nom_client VARCHAR(150) NOT NULL,
    email_client VARCHAR(150) NOT NULL,
    telephone_client VARCHAR(30) NOT NULL,
    adresse_livraison VARCHAR(255) NOT NULL,
    total NUMERIC(10, 2) NOT NULL DEFAULT 0,
    statut VARCHAR(30) NOT NULL DEFAULT 'en_attente',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Détails de chaque commande
CREATE TABLE commande_details (
    id SERIAL PRIMARY KEY,
    commande_id INTEGER NOT NULL REFERENCES commandes(id) ON DELETE CASCADE,
    chien_id INTEGER REFERENCES chiens(id) ON DELETE SET NULL,
    nom_chien VARCHAR(100) NOT NULL,
    quantite INTEGER NOT NULL,
    prix_unitaire NUMERIC(10, 2) NOT NULL
);

-- Le compte administrateur par défaut est créé par le script "npm run init-db"
-- (voir backend/scripts/initDb.js), afin que son mot de passe soit haché
-- correctement avec bcrypt au moment de la création.
