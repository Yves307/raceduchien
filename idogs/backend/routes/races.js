const express = require('express');
const db = require('../db');
const { verifierToken, verifierAdmin } = require('../middleware/auth');
const { creerUpload } = require('../middleware/upload');

const router = express.Router();
const upload = creerUpload('races');

// Liste de toutes les races (public - page Informations)
router.get('/', async (req, res) => {
  const resultat = await db.query('SELECT * FROM races ORDER BY nom ASC');
  res.json(resultat.rows);
});

// Détail d'une race
router.get('/:id', async (req, res) => {
  const resultat = await db.query('SELECT * FROM races WHERE id = $1', [req.params.id]);
  if (resultat.rows.length === 0) return res.status(404).json({ message: 'Race introuvable.' });
  res.json(resultat.rows[0]);
});

// Créer une race (admin uniquement) - avec upload d'une vraie photo
router.post('/', verifierToken, verifierAdmin, upload.single('image'), async (req, res) => {
  try {
    const { nom, origine, description, caractere, taille_moyenne, esperance_vie } = req.body;
    const image_url = req.file ? `/uploads/races/${req.file.filename}` : null;

    const resultat = await db.query(
      `INSERT INTO races (nom, origine, description, caractere, taille_moyenne, esperance_vie, image_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [nom, origine, description, caractere, taille_moyenne, esperance_vie, image_url]
    );
    res.status(201).json(resultat.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création de la race.' });
  }
});

// Modifier une race (admin uniquement)
router.put('/:id', verifierToken, verifierAdmin, upload.single('image'), async (req, res) => {
  try {
    const { nom, origine, description, caractere, taille_moyenne, esperance_vie } = req.body;
    const existante = await db.query('SELECT * FROM races WHERE id = $1', [req.params.id]);
    if (existante.rows.length === 0) return res.status(404).json({ message: 'Race introuvable.' });

    const image_url = req.file ? `/uploads/races/${req.file.filename}` : existante.rows[0].image_url;

    const resultat = await db.query(
      `UPDATE races SET nom=$1, origine=$2, description=$3, caractere=$4,
       taille_moyenne=$5, esperance_vie=$6, image_url=$7 WHERE id=$8 RETURNING *`,
      [nom, origine, description, caractere, taille_moyenne, esperance_vie, image_url, req.params.id]
    );
    res.json(resultat.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la modification de la race.' });
  }
});

// Supprimer une race (admin uniquement)
router.delete('/:id', verifierToken, verifierAdmin, async (req, res) => {
  await db.query('DELETE FROM races WHERE id = $1', [req.params.id]);
  res.json({ message: 'Race supprimée avec succès.' });
});

module.exports = router;
