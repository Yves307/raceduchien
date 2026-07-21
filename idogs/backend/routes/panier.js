const express = require('express');
const db = require('../db');
const { verifierToken } = require('../middleware/auth');

const router = express.Router();

// Contenu du panier de l'utilisateur connecté
router.get('/', verifierToken, async (req, res) => {
  const resultat = await db.query(
    `SELECT panier.id AS panier_id, panier.quantite, chiens.* FROM panier
     JOIN chiens ON panier.chien_id = chiens.id
     WHERE panier.utilisateur_id = $1 ORDER BY panier.created_at DESC`,
    [req.utilisateur.id]
  );
  res.json(resultat.rows);
});

// Ajouter (ou incrémenter) un chien dans le panier
router.post('/', verifierToken, async (req, res) => {
  const { chien_id, quantite } = req.body;
  const qte = quantite && quantite > 0 ? quantite : 1;

  const resultat = await db.query(
    `INSERT INTO panier (utilisateur_id, chien_id, quantite)
     VALUES ($1, $2, $3)
     ON CONFLICT (utilisateur_id, chien_id)
     DO UPDATE SET quantite = panier.quantite + EXCLUDED.quantite
     RETURNING *`,
    [req.utilisateur.id, chien_id, qte]
  );
  res.status(201).json(resultat.rows[0]);
});

// Modifier la quantité d'une ligne du panier
router.put('/:id', verifierToken, async (req, res) => {
  const { quantite } = req.body;
  if (quantite <= 0) {
    await db.query('DELETE FROM panier WHERE id = $1 AND utilisateur_id = $2', [req.params.id, req.utilisateur.id]);
    return res.json({ message: 'Ligne supprimée du panier.' });
  }
  const resultat = await db.query(
    'UPDATE panier SET quantite = $1 WHERE id = $2 AND utilisateur_id = $3 RETURNING *',
    [quantite, req.params.id, req.utilisateur.id]
  );
  res.json(resultat.rows[0]);
});

// Retirer un article du panier
router.delete('/:id', verifierToken, async (req, res) => {
  await db.query('DELETE FROM panier WHERE id = $1 AND utilisateur_id = $2', [req.params.id, req.utilisateur.id]);
  res.json({ message: 'Article retiré du panier.' });
});

// Vider le panier (utilisé après la validation d'une commande)
router.delete('/', verifierToken, async (req, res) => {
  await db.query('DELETE FROM panier WHERE utilisateur_id = $1', [req.utilisateur.id]);
  res.json({ message: 'Panier vidé.' });
});

module.exports = router;
