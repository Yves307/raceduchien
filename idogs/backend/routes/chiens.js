const express = require('express');
const db = require('../db');
const { verifierToken, verifierAdmin } = require('../middleware/auth');
const { creerUpload } = require('../middleware/upload');

const router = express.Router();
const upload = creerUpload('chiens');

// Liste des chiens, avec filtre optionnel par race (?race_id=) - public
router.get('/', async (req, res) => {
  const { race_id } = req.query;
  let requete = `SELECT chiens.*, races.nom AS race_nom FROM chiens
                 LEFT JOIN races ON chiens.race_id = races.id`;
  const params = [];
  if (race_id) {
    requete += ' WHERE chiens.race_id = $1';
    params.push(race_id);
  }
  requete += ' ORDER BY chiens.created_at DESC';
  const resultat = await db.query(requete, params);
  res.json(resultat.rows);
});

// Détail d'un chien
router.get('/:id', async (req, res) => {
  const resultat = await db.query(
    `SELECT chiens.*, races.nom AS race_nom FROM chiens
     LEFT JOIN races ON chiens.race_id = races.id WHERE chiens.id = $1`,
    [req.params.id]
  );
  if (resultat.rows.length === 0) return res.status(404).json({ message: 'Chien introuvable.' });
  res.json(resultat.rows[0]);
});

// Créer un chien (admin) avec vraie photo
router.post('/', verifierToken, verifierAdmin, upload.single('image'), async (req, res) => {
  try {
    const { nom, race_id, age, taille, poids, couleur, prix, stock, description } = req.body;
    const image_url = req.file ? `/uploads/chiens/${req.file.filename}` : null;

    const resultat = await db.query(
      `INSERT INTO chiens (nom, race_id, age, taille, poids, couleur, prix, stock, description, image_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [nom, race_id || null, age, taille, poids, couleur, prix || 0, stock || 1, description, image_url]
    );
    res.status(201).json(resultat.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création du chien.' });
  }
});

// Modifier un chien (admin)
router.put('/:id', verifierToken, verifierAdmin, upload.single('image'), async (req, res) => {
  try {
    const existant = await db.query('SELECT * FROM chiens WHERE id = $1', [req.params.id]);
    if (existant.rows.length === 0) return res.status(404).json({ message: 'Chien introuvable.' });

    const { nom, race_id, age, taille, poids, couleur, prix, stock, description } = req.body;
    const image_url = req.file ? `/uploads/chiens/${req.file.filename}` : existant.rows[0].image_url;

    const resultat = await db.query(
      `UPDATE chiens SET nom=$1, race_id=$2, age=$3, taille=$4, poids=$5, couleur=$6,
       prix=$7, stock=$8, description=$9, image_url=$10 WHERE id=$11 RETURNING *`,
      [nom, race_id || null, age, taille, poids, couleur, prix, stock, description, image_url, req.params.id]
    );
    res.json(resultat.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la modification du chien.' });
  }
});

// Supprimer un chien (admin)
router.delete('/:id', verifierToken, verifierAdmin, async (req, res) => {
  await db.query('DELETE FROM chiens WHERE id = $1', [req.params.id]);
  res.json({ message: 'Chien supprimé avec succès.' });
});

module.exports = router;
