const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { verifierToken } = require('../middleware/auth');

const router = express.Router();

// Inscription d'un client
router.post('/inscription', async (req, res) => {
  try {
    const { nom, email, mot_de_passe, telephone, adresse } = req.body;
    if (!nom || !email || !mot_de_passe) {
      return res.status(400).json({ message: 'Nom, email et mot de passe sont obligatoires.' });
    }

    const existant = await db.query('SELECT id FROM utilisateurs WHERE email = $1', [email]);
    if (existant.rows.length > 0) {
      return res.status(409).json({ message: 'Un compte existe déjà avec cet email.' });
    }

    const hash = await bcrypt.hash(mot_de_passe, 10);
    const resultat = await db.query(
      `INSERT INTO utilisateurs (nom, email, mot_de_passe, telephone, adresse, role)
       VALUES ($1, $2, $3, $4, $5, 'client')
       RETURNING id, nom, email, role`,
      [nom, email, hash, telephone || null, adresse || null]
    );

    const utilisateur = resultat.rows[0];
    const token = jwt.sign(
      { id: utilisateur.id, nom: utilisateur.nom, email: utilisateur.email, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ token, utilisateur });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur lors de l'inscription." });
  }
});

// Connexion
router.post('/connexion', async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;
    const resultat = await db.query('SELECT * FROM utilisateurs WHERE email = $1', [email]);
    if (resultat.rows.length === 0) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const utilisateur = resultat.rows[0];
    const motDePasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);
    if (!motDePasseValide) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const token = jwt.sign(
      { id: utilisateur.id, nom: utilisateur.nom, email: utilisateur.email, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      utilisateur: {
        id: utilisateur.id,
        nom: utilisateur.nom,
        email: utilisateur.email,
        role: utilisateur.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
});

// Profil de l'utilisateur connecté
router.get('/moi', verifierToken, async (req, res) => {
  const resultat = await db.query(
    'SELECT id, nom, email, telephone, adresse, role FROM utilisateurs WHERE id = $1',
    [req.utilisateur.id]
  );
  res.json(resultat.rows[0]);
});

module.exports = router;
