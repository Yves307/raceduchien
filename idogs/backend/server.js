require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const racesRoutes = require('./routes/races');
const chiensRoutes = require('./routes/chiens');
const panierRoutes = require('./routes/panier');
const commandesRoutes = require('./routes/commandes');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());

// Fichiers uploadés (vraies photos importées par l'admin), servis localement
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/races', racesRoutes);
app.use('/api/chiens', chiensRoutes);
app.use('/api/panier', panierRoutes);
app.use('/api/commandes', commandesRoutes);

app.get('/api/sante', (req, res) => {
  res.json({ statut: 'ok', message: 'API IDogs opérationnelle.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur IDogs démarré sur http://localhost:${PORT}`);
});
