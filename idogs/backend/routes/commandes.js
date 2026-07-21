const express = require('express');
const db = require('../db');
const { verifierToken, verifierAdmin } = require('../middleware/auth');

const router = express.Router();

// Passer une commande à partir du panier de l'utilisateur + formulaire client
router.post('/', verifierToken, async (req, res) => {
  const client = await db.pool.connect();
  try {
    const { nom_client, email_client, telephone_client, adresse_livraison } = req.body;
    if (!nom_client || !email_client || !telephone_client || !adresse_livraison) {
      return res.status(400).json({ message: 'Merci de compléter toutes les informations du client.' });
    }

    const panier = await client.query(
      `SELECT panier.quantite, chiens.id AS chien_id, chiens.nom, chiens.prix, chiens.stock FROM panier
       JOIN chiens ON panier.chien_id = chiens.id WHERE panier.utilisateur_id = $1`,
      [req.utilisateur.id]
    );

    if (panier.rows.length === 0) {
      return res.status(400).json({ message: 'Le panier est vide.' });
    }

    const total = panier.rows.reduce((somme, ligne) => somme + Number(ligne.prix) * ligne.quantite, 0);

    await client.query('BEGIN');

    const commande = await client.query(
      `INSERT INTO commandes (utilisateur_id, nom_client, email_client, telephone_client, adresse_livraison, total, statut)
       VALUES ($1,$2,$3,$4,$5,$6,'en_attente') RETURNING *`,
      [req.utilisateur.id, nom_client, email_client, telephone_client, adresse_livraison, total]
    );

    for (const ligne of panier.rows) {
      await client.query(
        `INSERT INTO commande_details (commande_id, chien_id, nom_chien, quantite, prix_unitaire)
         VALUES ($1,$2,$3,$4,$5)`,
        [commande.rows[0].id, ligne.chien_id, ligne.nom, ligne.quantite, ligne.prix]
      );
      await client.query(
        'UPDATE chiens SET stock = GREATEST(stock - $1, 0) WHERE id = $2',
        [ligne.quantite, ligne.chien_id]
      );
    }

    await client.query('DELETE FROM panier WHERE utilisateur_id = $1', [req.utilisateur.id]);
    await client.query('COMMIT');

    res.status(201).json({ commande: commande.rows[0], articles: panier.rows });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création de la commande.' });
  } finally {
    client.release();
  }
});

// Historique des commandes de l'utilisateur connecté
router.get('/mes-commandes', verifierToken, async (req, res) => {
  const commandes = await db.query(
    'SELECT * FROM commandes WHERE utilisateur_id = $1 ORDER BY created_at DESC',
    [req.utilisateur.id]
  );
  for (const commande of commandes.rows) {
    const details = await db.query('SELECT * FROM commande_details WHERE commande_id = $1', [commande.id]);
    commande.details = details.rows;
  }
  res.json(commandes.rows);
});

// Bon de commande détaillé (pour impression)
router.get('/:id', verifierToken, async (req, res) => {
  const commande = await db.query('SELECT * FROM commandes WHERE id = $1', [req.params.id]);
  if (commande.rows.length === 0) return res.status(404).json({ message: 'Commande introuvable.' });

  if (commande.rows[0].utilisateur_id !== req.utilisateur.id && req.utilisateur.role !== 'admin') {
    return res.status(403).json({ message: 'Accès non autorisé à cette commande.' });
  }

  const details = await db.query('SELECT * FROM commande_details WHERE commande_id = $1', [req.params.id]);
  res.json({ ...commande.rows[0], details: details.rows });
});

// Toutes les commandes (admin uniquement)
router.get('/', verifierToken, verifierAdmin, async (req, res) => {
  const resultat = await db.query('SELECT * FROM commandes ORDER BY created_at DESC');
  res.json(resultat.rows);
});

// Modifier le statut d'une commande (admin uniquement)
router.put('/:id/statut', verifierToken, verifierAdmin, async (req, res) => {
  const { statut } = req.body;
  const resultat = await db.query('UPDATE commandes SET statut = $1 WHERE id = $2 RETURNING *', [statut, req.params.id]);
  res.json(resultat.rows[0]);
});

module.exports = router;
